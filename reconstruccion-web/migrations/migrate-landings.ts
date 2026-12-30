/**
 * Script de migración de landings
 * Transforma el formato legacy (blocks) al nuevo formato (rows)
 * 
 * Uso:
 *   npx tsx scripts/migrations/migrate-landings.ts --dry-run
 *   npx tsx scripts/migrations/migrate-landings.ts --force
 */

import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs, writeBatch, doc, deleteDoc, runTransaction } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: process.env.PUBLIC_FIREBASE_API_KEY!,
  authDomain: process.env.PUBLIC_FIREBASE_AUTH_DOMAIN!,
  projectId: process.env.PUBLIC_FIREBASE_PROJECT_ID!,
  storageBucket: process.env.PUBLIC_FIREBASE_STORAGE_BUCKET!,
  messagingSenderId: process.env.PUBLIC_FIREBASE_MESSAGING_SENDER_ID!,
  appId: process.env.PUBLIC_FIREBASE_APP_ID!,
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

interface LegacyBlock {
  id?: string;
  type: string;
  title?: string;
  subtitle?: string;
  content?: string;
  buttonLabel?: string;
  buttonHref?: string;
  imageHref?: string;
  imageAlt?: string;
  backgroundImage?: string;
  backgroundVideo?: string;
  items?: any[];
  styles?: Record<string, any>;
  [key: string]: any;
}

interface LegacyLanding {
  id: string;
  slug: string;
  title: string;
  isActive?: boolean;
  requiredRole?: 'public' | 'client' | 'admin';
  rows?: any[];
  blocks?: LegacyBlock[];
  title?: string;
  metaTitle?: string;
  metaDescription?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  [key: string]: any;
}

interface NewLanding {
  id: string;
  slug: string;
  title: string;
  isActive: boolean;
  requiredRole?: 'public' | 'client' | 'admin';
  rows: any[];
  meta?: {
    title?: string;
    description?: string;
    socialTitle?: string;
    socialDescription?: string;
    socialImage?: string;
  };
  updatedAt?: any;
  createdAt?: any;
}

/**
 * Transfiere bloques legacy al formato rows
 */
function transformBlocksToRows(blocks: LegacyBlock[]): any[] {
  return [{
    id: 'row-1',
    gap: 0,
    paddingX: 0,
    paddingY: 0,
    columns: [{
      id: 'col-1',
      colSpan: 12,
      blocks: blocks.map((block, index) => ({
        ...block,
        order: index,
        id: block.id || `block-${index}`,
      })),
    }],
  }];
}

/**
 * Normaliza los metadatos SEO del landing
 */
function normalizeMeta(landing: LegacyLanding): NewLanding['meta'] {
  return {
    title: landing.title || landing.metaTitle,
    description: landing.metaDescription,
    socialTitle: landing.ogTitle || landing.title,
    socialDescription: landing.ogDescription || landing.metaDescription,
    socialImage: landing.ogImage || landing.imageHref,
  };
}

/**
 * Transforma un landing legacy al nuevo formato
 */
function migrateLanding(landing: LegacyLanding): NewLanding {
  const newLanding: NewLanding = {
    id: landing.id,
    slug: landing.slug,
    title: landing.title,
    isActive: landing.isActive ?? true,
    requiredRole: landing.requiredRole,
    rows: landing.rows ?? [],
    meta: normalizeMeta(landing),
    updatedAt: landing.updatedAt,
    createdAt: landing.createdAt,
  };

  // Si tiene blocks legacy y no tiene rows, transformar
  if (landing.blocks && (!landing.rows || landing.rows.length === 0)) {
    newLanding.rows = transformBlocksToRows(landing.blocks);
  }

  // Eliminar campos legacy
  delete (newLanding as any).blocks;
  delete (newLanding as any).title;
  delete (newLanding as any).metaTitle;
  delete (newLanding as any).metaDescription;
  delete (newLanding as any).ogTitle;
  delete (newLanding as any).ogDescription;
  delete (newLanding as any).ogImage;

  return newLanding;
}

/**
 * Verifica si un landing necesita migración
 */
function needsMigration(landing: LegacyLanding): boolean {
  return !landing.rows || landing.rows.length === 0;
}

/**
 * Obtiene todos los landings de Firestore
 */
async function getAllLandings(): Promise<LegacyLanding[]> {
  const landingCol = collection(db, 'landing_pages');
  const snapshot = await getDocs(landingCol);
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
  })) as LegacyLanding[];
}

/**
 * Migración por lotes con batch
 */
async function migrateLandingsBatch(batchSize = 100, dryRun = false) {
  console.log(`\n${dryRun ? '[DRY RUN]' : '[MIGRATING]'} Obteniendo landings de Firestore...`);
  
  const landings = await getAllLandings();
  console.log(`Found ${landings.length} total landings`);
  
  const needMigration = landings.filter(needsMigration);
  console.log(`${needMigration.length} landings need migration`);
  
  if (dryRun) {
    console.log('\n=== DRY RUN - Landings que serían migrados ===');
    needMigration.forEach(landing => {
      console.log(`  - ${landing.id} (slug: ${landing.slug})`);
    });
    return;
  }

  console.log('\n=== INICIANDO MIGRACIÓN ===');
  
  let processed = 0;
  let errors = 0;
  
  for (let i = 0; i < needMigration.length; i += batchSize) {
    const batch = needMigration.slice(i, i + batchSize);
    const batchNum = Math.floor(i / batchSize) + 1;
    const totalBatches = Math.ceil(needMigration.length / batchSize);
    
    console.log(`\nProcesando lote ${batchNum}/${totalBatches}...`);
    
    try {
      await runTransaction(db, async (transaction) => {
        for (const legacyLanding of batch) {
          const newLanding = migrateLanding(legacyLanding);
          const landingRef = doc(db, 'landing_pages', legacyLanding.id);
          
          console.log(`  ✓ Migrando: ${legacyLanding.slug}`);
          
          // Verificar que los bloques se transformaron correctamente
          if (!newLanding.rows || newLanding.rows.length === 0) {
            console.error(`  ✗ ERROR: No se pudieron transformar rows para ${legacyLanding.slug}`);
            errors++;
            return;
          }
          
          transaction.update(landingRef, newLanding);
          processed++;
        }
      });
    } catch (error) {
      console.error(`Error en lote ${batchNum}:`, error);
      errors++;
    }
  }
  
  console.log(`\n=== RESUMEN ===`);
  console.log(`Processed: ${processed}`);
  console.log(`Errors: ${errors}`);
  console.log(`Total: ${needMigration.length}`);
}

/**
 * Verifica la integridad de datos migrados
 */
async function verifyIntegrity() {
  console.log('\n=== VERIFICANDO INTEGRIDAD ===');
  
  const landings = await getAllLandings();
  let issues: string[] = [];
  
  landings.forEach(landing => {
    // Verificar slug único
    if (!landing.slug) {
      issues.push(`Landing ${landing.id} sin slug`);
    }
    
    // Verificar rows
    if (!landing.rows || landing.rows.length === 0) {
      issues.push(`Landing ${landing.slug} sin rows`);
    }
    
    // Verificar estructura de rows
    if (landing.rows) {
      landing.rows.forEach((row: any) => {
        if (!row.columns || row.columns.length === 0) {
          issues.push(`Landing ${landing.slug} con row sin columns`);
        }
      });
    }
  });
  
  if (issues.length > 0) {
    console.log('Problemas encontrados:');
    issues.forEach(issue => console.log(`  - ${issue}`));
  } else {
    console.log('✓ Todas las landings migradas correctamente');
  }
}

/**
 * Main
 */
async function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes('--dry-run');
  const verify = args.includes('--verify');
  
  if (dryRun) {
    process.env.PUBLIC_FIREBASE_API_KEY = process.env.PUBLIC_FIREBASE_API_KEY || 'test-key';
    process.env.PUBLIC_FIREBASE_AUTH_DOMAIN = process.env.PUBLIC_FIREBASE_AUTH_DOMAIN || 'test-project.firebaseapp.com';
    process.env.PUBLIC_FIREBASE_PROJECT_ID = process.env.PUBLIC_FIREBASE_PROJECT_ID || 'test-project';
    process.env.PUBLIC_FIREBASE_STORAGE_BUCKET = process.env.PUBLIC_FIREBASE_STORAGE_BUCKET || 'test-project.appspot.com';
    process.env.PUBLIC_FIREBASE_MESSAGING_SENDER_ID = process.env.PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '123456';
    process.env.PUBLIC_FIREBASE_APP_ID = process.env.PUBLIC_FIREBASE_APP_ID || '1:123456:web:abc123';
  }
  
  try {
    if (verify) {
      await verifyIntegrity();
    } else {
      await migrateLandingsBatch(50, dryRun);
    }
  } catch (error) {
    console.error('Error fatal:', error);
    process.exit(1);
  }
  
  process.exit(0);
}

main();
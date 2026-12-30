/**
 * Script de verificación de integridad de datos
 * Verifica referencias entre colecciones críticas
 * 
 * Uso:
 *   npx tsx scripts/migrations/verify-integrity.ts
 */

import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs, query, where } from 'firebase/firestore';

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

interface ValidationResult {
  collection: string;
  issues: string[];
  count: number;
}

/**
 * Verifica referencias de orders a users
 */
async function validateOrderUserReferences(): Promise<ValidationResult> {
  const result: ValidationResult = {
    collection: 'orders',
    issues: [],
    count: 0,
  };

  const ordersCol = collection(db, 'orders');
  const snapshot = await getDocs(ordersCol);
  result.count = snapshot.size;

  const validUserIds = new Set<string>();
  const usersSnapshot = await getDocs(collection(db, 'users'));
  usersSnapshot.forEach(doc => validUserIds.add(doc.id));

  snapshot.forEach(doc => {
    const data = doc.data() as any;
    if (data.userId && !validUserIds.has(data.userId)) {
      result.issues.push(`Order ${doc.id}: userId inválido "${data.userId}"`);
    }
  });

  return result;
}

/**
 * Verifica referencias de projects a orders
 */
async function validateProjectOrderReferences(): Promise<ValidationResult> {
  const result: ValidationResult = {
    collection: 'projects',
    issues: [],
    count: 0,
  };

  const projectsCol = collection(db, 'projects');
  const snapshot = await getDocs(projectsCol);
  result.count = snapshot.size;

  const validOrderIds = new Set<string>();
  const ordersSnapshot = await getDocs(collection(db, 'orders'));
  ordersSnapshot.forEach(doc => validOrderIds.add(doc.id));

  snapshot.forEach(doc => {
    const data = doc.data() as any;
    if (data.orderId && !validOrderIds.has(data.orderId)) {
      result.issues.push(`Project ${doc.id}: orderId inválido "${data.orderId}"`);
    }
  });

  return result;
}

/**
 * Verifica referencias de milestones a projects
 */
async function validateMilestoneProjectReferences(): Promise<ValidationResult> {
  const result: ValidationResult = {
    collection: 'milestones',
    issues: [],
    count: 0,
  };

  const milestonesCol = collection(db, 'milestones');
  const snapshot = await getDocs(milestonesCol);
  result.count = snapshot.size;

  const validProjectIds = new Set<string>();
  const projectsSnapshot = await getDocs(collection(db, 'projects'));
  projectsSnapshot.forEach(doc => validProjectIds.add(doc.id));

  snapshot.forEach(doc => {
    const data = doc.data() as any;
    if (data.projectId && !validProjectIds.has(data.projectId)) {
      result.issues.push(`Milestone ${doc.id}: projectId inválido "${data.projectId}"`);
    }
  });

  return result;
}

/**
 * Verifica referencias de services en orders
 */
async function validateOrderServiceReferences(): Promise<ValidationResult> {
  const result: ValidationResult = {
    collection: 'orders',
    issues: [],
    count: 0,
  };

  const ordersCol = collection(db, 'orders');
  const snapshot = await getDocs(ordersCol);
  result.count = snapshot.size;

  const validServiceIds = new Set<string>();
  const servicesSnapshot = await getDocs(collection(db, 'services'));
  servicesSnapshot.forEach(doc => validServiceIds.add(doc.id));

  snapshot.forEach(doc => {
    const data = doc.data() as any;
    if (data.serviceId && !validServiceIds.has(data.serviceId)) {
      result.issues.push(`Order ${doc.id}: serviceId inválido "${data.serviceId}"`);
    }
  });

  return result;
}

/**
 * Verifica licenses vs product_orders
 */
async function validateLicenseOrderReferences(): Promise<ValidationResult> {
  const result: ValidationResult = {
    collection: 'licenses',
    issues: [],
    count: 0,
  };

  const licensesCol = collection(db, 'licenses');
  const snapshot = await getDocs(licensesCol);
  result.count = snapshot.size;

  const validOrderIds = new Set<string>();
  const ordersSnapshot = await getDocs(collection(db, 'product_orders'));
  ordersSnapshot.forEach(doc => validOrderIds.add(doc.id));

  snapshot.forEach(doc => {
    const data = doc.data() as any;
    if (data.orderId && !validOrderIds.has(data.orderId)) {
      result.issues.push(`License ${doc.id}: orderId inválido "${data.orderId}"`);
    }
  });

  return result;
}

/**
 * Verifica integridad de landing_pages
 */
async function validateLandingPages(): Promise<ValidationResult> {
  const result: ValidationResult = {
    collection: 'landing_pages',
    issues: [],
    count: 0,
  };

  const landingsCol = collection(db, 'landing_pages');
  const snapshot = await getDocs(landingsCol);
  result.count = snapshot.size;

  const seenSlugs = new Set<string>();

  snapshot.forEach(doc => {
    const data = doc.data() as any;
    
    // Slug único
    if (data.slug) {
      if (seenSlugs.has(data.slug)) {
        result.issues.push(`Landing ${doc.id}: slug duplicado "${data.slug}"`);
      }
      seenSlugs.add(data.slug);
    }
    
    // Rows válidas
    if (data.rows) {
      if (!Array.isArray(data.rows)) {
        result.issues.push(`Landing ${doc.id}: rows no es un array`);
      } else {
        data.rows.forEach((row: any, index: number) => {
          if (!row.columns || !Array.isArray(row.columns)) {
            result.issues.push(`Landing ${doc.id}: row[${index}] sin columns validas`);
          }
        });
      }
    } else {
      result.issues.push(`Landing ${doc.id}: sin campo rows`);
    }
  });

  return result;
}

/**
 * Ejecuta todas las validaciones
 */
async function runAllValidations() {
  console.log('=== VERIFICACIÓN DE INTEGRIDAD DE DATOS ===\n');

  const validations = [
    validateLandingPages,
    validateOrderUserReferences,
    validateProjectOrderReferences,
    validateMilestoneProjectReferences,
    validateOrderServiceReferences,
    validateLicenseOrderReferences,
  ];

  let totalIssues = 0;

  for (const validation of validations) {
    try {
      console.log(`Validando: ${validation.name}...`);
      const result = await validation();

      if (result.issues.length > 0) {
        console.log(`  ✗ ${result.issues.length} problemas encontrados:`);
        result.issues.forEach(issue => console.log(`    - ${issue}`));
        totalIssues += result.issues.length;
      } else {
        console.log(`  ✓ ${result.count} documentos validados correctamente`);
      }
    } catch (error) {
      console.error(`  ✗ Error validando ${validation.name}:`, error);
      totalIssues++;
    }
  }

  console.log(`\n=== RESUMEN ===`);
  console.log(`Total de problemas: ${totalIssues}`);

  if (totalIssues === 0) {
    console.log('\n✓ Todos los datos tienen referencias válidas');
  } else {
    console.log('\n⚠ Por favor corregir los problemas listados arriba');
    process.exit(1);
  }
}

/**
 * Main
 */
async function main() {
  // Cargar variables de entorno
  if (!process.env.PUBLIC_FIREBASE_API_KEY) {
    console.error('Error: Faltan variables de entorno de Firebase');
    console.error('Configura: PUBLIC_FIREBASE_API_KEY, PUBLIC_FIREBASE_AUTH_DOMAIN, etc.');
    process.exit(1);
  }

  try {
    await runAllValidations();
  } catch (error) {
    console.error('Error fatal:', error);
    process.exit(1);
  }

  process.exit(0);
}

main();
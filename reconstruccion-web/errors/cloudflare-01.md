{
  "cloudflare": {
    "colo": "IAD",
    "script_name": "rubenvillar-web",
    "script_version": {
      "id": "f1758eb5-d16c-4fb7-a2cc-886a7f21e178"
    },
    "execution_model": "stateless",
    "handler_type": "fetch",
    "ray_id": "a6c87a728f2a8bbe",
    "verified_bot_category": "AI Crawler",
    "outcome": "exception",
    "asn": 14618,
    "invocation": {
      "sequence": {
        "number": 1
      }
    },
    "response": {
      "time_to_first_byte_ms": 318
    }
  },
  "faas": {
    "invoked_region": "ENAM",
    "name": "rubenvillar-web",
    "version": "f1758eb5-d16c-4fb7-a2cc-886a7f21e178",
    "invocation_id": "b3ef2e57625bc08e1085cb7bf31acd35",
    "trigger": "http"
  },
  "cloud": {
    "provider": "cloudflare",
    "platform": "cloudflare.workers"
  },
  "telemetry": {
    "sdk": {
      "language": "js",
      "name": "workers-observability"
    }
  },
  "service": {
    "name": "rubenvillar-web"
  },
  "scope": {
    "name": "workers-observability"
  },
  "url": {
    "full": "https://rubenvillar.online/blog/seo-local-en-2026-por-que-tu-negocio-pierde-clientes-en-google-maps-y-cmo-solucionarlo",
    "path": "/blog/seo-local-en-2026-por-que-tu-negocio-pierde-clientes-en-google-maps-y-cmo-solucionarlo",
    "query": "",
    "scheme": "https"
  },
  "http": {
    "request": {
      "method": "GET",
      "header": {
        "accept-encoding": "gzip, br"
      }
    },
    "response": {
      "status_code": 500
    }
  },
  "user_agent": {
    "original": "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; Amazonbot/0.1; +https://developer.amazon.com/support/amazonbot) Chrome/119.0.6045.214 Safari/537.36",
    "browser": {
      "name": "Chrome",
      "major_version": "119",
      "version": "119.0.6045.214"
    },
    "engine": {
      "name": "Blink",
      "version": "119.0.6045.214"
    }
  },
  "geo": {
    "timezone": "America/New_York",
    "continent": {
      "code": "NA"
    },
    "country": {
      "code": "US"
    },
    "locality": {
      "name": "Ashburn",
      "region": "Virginia"
    }
  },
  "server": {
    "port": "",
    "address": "rubenvillar.online"
  },
  "network": {
    "protocol": {
      "name": "https"
    }
  },
  "error": {
    "type": "Error"
  },
  "traceId": "635fd2df756f604f580c7a68bd7330fa",
  "spanId": "84d377a3a506742a",
  "name": "GET",
  "cpu_time_ms": 84,
  "wall_time_ms": 89,
  "startTime": 1797705024470,
  "endTime": 1797705024788,
  "durationMS": 318,
  "$metadata": {
    "id": "01MA7S3GYP0000000000000001",
    "requestId": "b3ef2e57625bc08e1085cb7bf31acd35",
    "rayId": "a6c87a728f2a8bbe",
    "traceId": "635fd2df756f604f580c7a68bd7330fa",
    "spanId": "84d377a3a506742a",
    "trigger": "rubenvillar-web",
    "transactionName": "GET https://rubenvillar.online/blog/seo-local-en-2026-por-que-tu-negocio-pierde-clientes-en-google-maps-y-cmo-solucionarlo",
    "startTime": "2026-12-19T18:30:24.470Z",
    "startTimeNs": "1797705024470000000",
    "endTime": "2026-12-19T18:30:24.788Z",
    "endTimeNs": "1797705024788000000",
    "timestampNs": "1797705024470000000",
    "service": "rubenvillar-web",
    "level": "error",
    "traceDuration": 318,
    "error": "Missing required Firebase environment variables: PUBLIC_FIREBASE_API_KEY, PUBLIC_FIREBASE_AUTH_DOMAIN, PUBLIC_FIREBASE_PROJECT_ID, PUBLIC_FIREBASE_STORAGE_BUCKET, PUBLIC_FIREBASE_MESSAGING_SENDER_ID, PUBLIC_FIREBASE_APP_ID",
    "message": "rubenvillar-web GET 500",
    "spanName": "GET",
    "type": "span",
    "eventSize": 2980,
    "spanStatus": "error",
    "spanStatusMessage": "Missing required Firebase environment variables: PUBLIC_FIREBASE_API_KEY, PUBLIC_FIREBASE_AUTH_DOMAIN, PUBLIC_FIREBASE_PROJECT_ID, PUBLIC_FIREBASE_STORAGE_BUCKET, PUBLIC_FIREBASE_MESSAGING_SENDER_ID, PUBLIC_FIREBASE_APP_ID"
  }
}

{
  "level": "error",
  "message": "18:30:24 [ERROR] Error: Missing required Firebase environment variables: PUBLIC_FIREBASE_API_KEY, PUBLIC_FIREBASE_AUTH_DOMAIN, PUBLIC_FIREBASE_PROJECT_ID, PUBLIC_FIREBASE_STORAGE_BUCKET, PUBLIC_FIREBASE_MESSAGING_SENDER_ID, PUBLIC_FIREBASE_APP_ID\n    at validateFirebaseEnvVars (file:///bundle/chunks/config_CqIlJRI4.mjs:17:11)\n    at file:///bundle/chunks/config_CqIlJRI4.mjs:20:1\n    at _page136 (file:///bundle/chunks/worker-entry_DI5T4VCe.mjs:20790:24)\n    at AppPipeline.getModuleForRoute (file:///bundle/chunks/worker-entry_DI5T4VCe.mjs:8852:20)\n    at AppPipeline.getComponentByRoute (file:///bundle/chunks/worker-entry_DI5T4VCe.mjs:8824:31)\n    at FetchState.loadComponentInstance (file:///bundle/chunks/worker-entry_DI5T4VCe.mjs:6224:52)\n    at FetchState.getProps (file:///bundle/chunks/worker-entry_DI5T4VCe.mjs:6442:28)\n    at AstroMiddleware.handle (file:///bundle/chunks/worker-entry_DI5T4VCe.mjs:5343:17)\n    at AstroHandler.render (file:///bundle/chunks/worker-entry_DI5T4VCe.mjs:8109:48)\n    at async App.render (file:///bundle/chunks/worker-entry_DI5T4VCe.mjs:8569:18)",
  "$workers": {
    "truncated": false,
    "scriptName": "rubenvillar-web",
    "scriptVersion": {
      "id": "f1758eb5-d16c-4fb7-a2cc-886a7f21e178"
    },
    "eventType": "fetch",
    "executionModel": "stateless",
    "event": {
      "request": {
        "method": "GET",
        "url": "https://rubenvillar.online/blog/seo-local-en-2026-por-que-tu-negocio-pierde-clientes-en-google-maps-y-cmo-solucionarlo",
        "path": "/blog/seo-local-en-2026-por-que-tu-negocio-pierde-clientes-en-google-maps-y-cmo-solucionarlo"
      }
    }
  },
  "$metadata": {
    "id": "01MA7S3H8M0000000000000001",
    "requestId": "b3ef2e57625bc08e1085cb7bf31acd35",
    "rayId": "a6c87a728f2a8bbe",
    "traceId": "635fd2df756f604f580c7a68bd7330fa",
    "spanId": "84d377a3a506742a",
    "trigger": "GET /blog/seo-local-en-2026-por-que-tu-negocio-pierde-clientes-en-google-maps-y-cmo-solucionarlo",
    "timestampNs": "1797705024788000000",
    "service": "rubenvillar-web",
    "level": "error",
    "error": "18:30:24 [ERROR] Error: Missing required Firebase environment variables: PUBLIC_FIREBASE_API_KEY, PUBLIC_FIREBASE_AUTH_DOMAIN, PUBLIC_FIREBASE_PROJECT_ID, PUBLIC_FIREBASE_STORAGE_BUCKET, PUBLIC_FIREBASE_MESSAGING_SENDER_ID, PUBLIC_FIREBASE_APP_ID\n    at validateFirebaseEnvVars (file:///bundle/chunks/config_CqIlJRI4.mjs:17:11)\n    at file:///bundle/chunks/config_CqIlJRI4.mjs:20:1\n    at _page136 (file:///bundle/chunks/worker-entry_DI5T4VCe.mjs:20790:24)\n    at AppPipeline.getModuleForRoute (file:///bundle/chunks/worker-entry_DI5T4VCe.mjs:8852:20)\n    at AppPipeline.getComponentByRoute (file:///bundle/chunks/worker-entry_DI5T4VCe.mjs:8824:31)\n    at FetchState.loadComponentInstance (file:///bundle/chunks/worker-entry_DI5T4VCe.mjs:6224:52)\n    at FetchState.getProps (file:///bundle/chunks/worker-entry_DI5T4VCe.mjs:6442:28)\n    at AstroMiddleware.handle (file:///bundle/chunks/worker-entry_DI5T4VCe.mjs:5343:17)\n    at AstroHandler.render (file:///bundle/chunks/worker-entry_DI5T4VCe.mjs:8109:48)\n    at async App.render (file:///bundle/chunks/worker-entry_DI5T4VCe.mjs:8569:18)",
    "message": "18:30:24 [ERROR] Error: Missing required Firebase environment variables: PUBLIC_FIREBASE_API_KEY, PUBLIC_FIREBASE_AUTH_DOMAIN, PUBLIC_FIREBASE_PROJECT_ID, PUBLIC_FIREBASE_STORAGE_BUCKET, PUBLIC_FIREBASE_MESSAGING_SENDER_ID, PUBLIC_FIREBASE_APP_ID\n    at validateFirebaseEnvVars (file:///bundle/chunks/config_CqIlJRI4.mjs:17:11)\n    at file:///bundle/chunks/config_CqIlJRI4.mjs:20:1\n    at _page136 (file:///bundle/chunks/worker-entry_DI5T4VCe.mjs:20790:24)\n    at AppPipeline.getModuleForRoute (file:///bundle/chunks/worker-entry_DI5T4VCe.mjs:8852:20)\n    at AppPipeline.getComponentByRoute (file:///bundle/chunks/worker-entry_DI5T4VCe.mjs:8824:31)\n    at FetchState.loadComponentInstance (file:///bundle/chunks/worker-entry_DI5T4VCe.mjs:6224:52)\n    at FetchState.getProps (file:///bundle/chunks/worker-entry_DI5T4VCe.mjs:6442:28)\n    at AstroMiddleware.handle (file:///bundle/chunks/worker-entry_DI5T4VCe.mjs:5343:17)\n    at AstroHandler.render (file:///bundle/chunks/worker-entry_DI5T4VCe.mjs:8109:48)\n    at async App.render (file:///bundle/chunks/worker-entry_DI5T4VCe.mjs:8569:18)",
    "account": "fd9e93f18da5bebb688bd26cade0d2d2",
    "type": "cf-worker",
    "origin": "fetch",
    "eventSize": 4267
  }
}

{
  "message": "Missing required Firebase environment variables: PUBLIC_FIREBASE_API_KEY, PUBLIC_FIREBASE_AUTH_DOMAIN, PUBLIC_FIREBASE_PROJECT_ID, PUBLIC_FIREBASE_STORAGE_BUCKET, PUBLIC_FIREBASE_MESSAGING_SENDER_ID, PUBLIC_FIREBASE_APP_ID",
  "exception": {
    "name": "Error",
    "stack": "    at validateFirebaseEnvVars (file:///bundle/chunks/config_CqIlJRI4.mjs:17:11)\n    at file:///bundle/chunks/config_CqIlJRI4.mjs:20:1\n    at _page136 (file:///bundle/chunks/worker-entry_DI5T4VCe.mjs:20790:24)\n    at AppPipeline.getModuleForRoute (file:///bundle/chunks/worker-entry_DI5T4VCe.mjs:8852:20)\n    at AppPipeline.getComponentByRoute (file:///bundle/chunks/worker-entry_DI5T4VCe.mjs:8824:31)\n    at FetchState.loadComponentInstance (file:///bundle/chunks/worker-entry_DI5T4VCe.mjs:6224:52)\n    at FetchState.getProps (file:///bundle/chunks/worker-entry_DI5T4VCe.mjs:6442:28)\n    at AstroMiddleware.handle (file:///bundle/chunks/worker-entry_DI5T4VCe.mjs:5343:17)\n    at AstroHandler.render (file:///bundle/chunks/worker-entry_DI5T4VCe.mjs:8109:48)\n    at async App.render (file:///bundle/chunks/worker-entry_DI5T4VCe.mjs:8569:18)",
    "timestamp": 1797705024788
  },
  "$workers": {
    "truncated": false,
    "scriptName": "rubenvillar-web",
    "scriptVersion": {
      "id": "f1758eb5-d16c-4fb7-a2cc-886a7f21e178"
    },
    "eventType": "fetch",
    "executionModel": "stateless",
    "event": {
      "request": {
        "method": "GET",
        "url": "https://rubenvillar.online/blog/seo-local-en-2026-por-que-tu-negocio-pierde-clientes-en-google-maps-y-cmo-solucionarlo",
        "path": "/blog/seo-local-en-2026-por-que-tu-negocio-pierde-clientes-en-google-maps-y-cmo-solucionarlo"
      }
    }
  },
  "$metadata": {
    "id": "01MA7S3H8M0000000000000002",
    "requestId": "b3ef2e57625bc08e1085cb7bf31acd35",
    "rayId": "a6c87a728f2a8bbe",
    "traceId": "635fd2df756f604f580c7a68bd7330fa",
    "spanId": "84d377a3a506742a",
    "trigger": "GET /blog/seo-local-en-2026-por-que-tu-negocio-pierde-clientes-en-google-maps-y-cmo-solucionarlo",
    "timestampNs": "1797705024788000000",
    "service": "rubenvillar-web",
    "level": "error",
    "error": "Missing required Firebase environment variables: PUBLIC_FIREBASE_API_KEY, PUBLIC_FIREBASE_AUTH_DOMAIN, PUBLIC_FIREBASE_PROJECT_ID, PUBLIC_FIREBASE_STORAGE_BUCKET, PUBLIC_FIREBASE_MESSAGING_SENDER_ID, PUBLIC_FIREBASE_APP_ID",
    "message": "Missing required Firebase environment variables: PUBLIC_FIREBASE_API_KEY, PUBLIC_FIREBASE_AUTH_DOMAIN, PUBLIC_FIREBASE_PROJECT_ID, PUBLIC_FIREBASE_STORAGE_BUCKET, PUBLIC_FIREBASE_MESSAGING_SENDER_ID, PUBLIC_FIREBASE_APP_ID",
    "account": "fd9e93f18da5bebb688bd26cade0d2d2",
    "type": "cf-worker",
    "origin": "fetch",
    "eventSize": 2572
  }
}

{
  "level": "error",
  "message": "GET https://rubenvillar.online/blog/seo-local-en-2026-por-que-tu-negocio-pierde-clientes-en-google-maps-y-cmo-solucionarlo",
  "$workers": {
    "truncated": false,
    "event": {
      "request": {
        "cf": {
          "isEUCountry": false,
          "httpProtocol": "HTTP/1.1",
          "clientAcceptEncoding": "gzip, deflate",
          "requestPriority": "",
          "requestHeaderNames": [
            "Connection",
            "User-Agent",
            "Host",
            "Accept-Encoding"
          ],
          "colo": "IAD",
          "asOrganization": "Amazon Technologies Inc.",
          "country": "US",
          "city": "Ashburn",
          "continent": "NA",
          "region": "Virginia",
          "regionCode": "VA",
          "timezone": "America/New_York",
          "longitude": "-77.48749",
          "latitude": "39.04372",
          "postalCode": "20147",
          "metroCode": "511",
          "tlsVersion": "TLSv1.3",
          "tlsCipher": "AEAD-AES256-GCM-SHA384",
          "tlsClientKeyExchangeGroup": "P-256",
          "tlsClientCiphersSha1": "+Aeqgx7I8dOfOn7b9cp77RBwRi4=",
          "tlsClientExtensionsSha1": "7UQlqeEjT+4QVHzru7tpSmIpabY=",
          "tlsClientExtensionsSha1Le": "fHC5m8Kl0VTp7SC27yKOp//APOk=",
          "tlsClientHelloLength": "400",
          "verifiedBotCategory": "AI Crawler",
          "edgeRequestKeepAliveStatus": 1,
          "clientTcpRtt": 1,
          "clientQuicRtt": 0,
          "asn": 14618,
          "edgeL4": {
            "deliveryRate": 3203539
          }
        },
        "headers": {
          "accept-encoding": "gzip, br",
          "cf-connecting-ip": "54.157.84.74",
          "cf-ipcountry": "US",
          "cf-ray": "a6c87a728f2a8bbe",
          "cf-visitor": "{\"scheme\":\"https\"}",
          "connection": "Keep-Alive",
          "host": "rubenvillar.online",
          "user-agent": "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; Amazonbot/0.1; +https://developer.amazon.com/support/amazonbot) Chrome/119.0.6045.214 Safari/537.36",
          "x-forwarded-proto": "https",
          "x-real-ip": "54.157.84.74"
        },
        "method": "GET",
        "url": "https://rubenvillar.online/blog/seo-local-en-2026-por-que-tu-negocio-pierde-clientes-en-google-maps-y-cmo-solucionarlo"
      },
      "path": "/blog/seo-local-en-2026-por-que-tu-negocio-pierde-clientes-en-google-maps-y-cmo-solucionarlo",
      "response": {
        "status": 500
      }
    },
    "scriptName": "rubenvillar-web",
    "scriptVersion": {
      "id": "f1758eb5-d16c-4fb7-a2cc-886a7f21e178"
    },
    "eventType": "fetch",
    "executionModel": "stateless",
    "outcome": "exception",
    "wallTimeMs": 89,
    "cpuTimeMs": 84
  },
  "$metadata": {
    "id": "01MA7S3H8M0000000000000004",
    "requestId": "b3ef2e57625bc08e1085cb7bf31acd35",
    "rayId": "a6c87a728f2a8bbe",
    "traceId": "635fd2df756f604f580c7a68bd7330fa",
    "trigger": "GET /blog/seo-local-en-2026-por-que-tu-negocio-pierde-clientes-en-google-maps-y-cmo-solucionarlo",
    "timestampNs": "1797705024788000000",
    "service": "rubenvillar-web",
    "level": "error",
    "error": "GET https://rubenvillar.online/blog/seo-local-en-2026-por-que-tu-negocio-pierde-clientes-en-google-maps-y-cmo-solucionarlo",
    "message": "GET https://rubenvillar.online/blog/seo-local-en-2026-por-que-tu-negocio-pierde-clientes-en-google-maps-y-cmo-solucionarlo",
    "account": "fd9e93f18da5bebb688bd26cade0d2d2",
    "type": "cf-worker-event",
    "origin": "fetch",
    "eventSize": 3810
  }
}

{
  "message": "exception",
  "attributes": {
    "exception": {
      "type": "Error",
      "message": "Missing required Firebase environment variables: PUBLIC_FIREBASE_API_KEY, PUBLIC_FIREBASE_AUTH_DOMAIN, PUBLIC_FIREBASE_PROJECT_ID, PUBLIC_FIREBASE_STORAGE_BUCKET, PUBLIC_FIREBASE_MESSAGING_SENDER_ID, PUBLIC_FIREBASE_APP_ID",
      "stacktrace": "    at validateFirebaseEnvVars (file:///bundle/chunks/config_CqIlJRI4.mjs:17:11)\n    at file:///bundle/chunks/config_CqIlJRI4.mjs:20:1\n    at _page136 (file:///bundle/chunks/worker-entry_DI5T4VCe.mjs:20790:24)\n    at AppPipeline.getModuleForRoute (file:///bundle/chunks/worker-entry_DI5T4VCe.mjs:8852:20)\n    at AppPipeline.getComponentByRoute (file:///bundle/chunks/worker-entry_DI5T4VCe.mjs:8824:31)\n    at FetchState.loadComponentInstance (file:///bundle/chunks/worker-entry_DI5T4VCe.mjs:6224:52)\n    at FetchState.getProps (file:///bundle/chunks/worker-entry_DI5T4VCe.mjs:6442:28)\n    at AstroMiddleware.handle (file:///bundle/chunks/worker-entry_DI5T4VCe.mjs:5343:17)\n    at AstroHandler.render (file:///bundle/chunks/worker-entry_DI5T4VCe.mjs:8109:48)\n    at async App.render (file:///bundle/chunks/worker-entry_DI5T4VCe.mjs:8569:18)"
    }
  },
  "traceId": "635fd2df756f604f580c7a68bd7330fa",
  "spanId": "84d377a3a506742a",
  "$metadata": {
    "id": "01MA7S3H8M44XR4SBWRJTQ3X6P",
    "traceId": "635fd2df756f604f580c7a68bd7330fa",
    "spanId": "84d377a3a506742a",
    "trigger": "rubenvillar-web",
    "timestampNs": "1797705024788000000",
    "service": "rubenvillar-web",
    "level": "error",
    "error": "Missing required Firebase environment variables: PUBLIC_FIREBASE_API_KEY, PUBLIC_FIREBASE_AUTH_DOMAIN, PUBLIC_FIREBASE_PROJECT_ID, PUBLIC_FIREBASE_STORAGE_BUCKET, PUBLIC_FIREBASE_MESSAGING_SENDER_ID, PUBLIC_FIREBASE_APP_ID",
    "message": "exception",
    "type": "span_event",
    "eventSize": 1620
  }
}
import type { Project, ProjectCopy, ProjectSource } from "@/types/project";
import { locales, type Locale } from "@/lib/i18n/config";
import { profile } from "./profile";

// Every claim below is taken from the project repositories, their reports and notebooks.
// Financial figures in Retention Copilot are simulations under the stated assumptions.
// Spanish copy uses es-CO number formatting (1.370; 0,855), as in the project's own Spanish docs.
// Sections that have no evidence are omitted in both languages (checked by assertCopyParity).
const github = profile.links.github;

const sources: ProjectSource[] = [
  {
    slug: "retention-copilot",
    title: "Retention Copilot",
    repositoryUrl: `${github}/bank-churn-profit-optimization`,
    featured: true,
    technologies: ["Python", "pandas", "NumPy", "Scikit-learn", "XGBoost", "Streamlit", "GitHub Actions"],
    heroImage: { src: "/projects/retention-copilot/overview.png", width: 3418, height: 1974, tone: "dark" },
    copy: {
      en: {
        category: "Data Science & ML · Banking",
        description: "Churn prediction turned into a retention decision: who to contact, ranked by expected profit.",
        overview: [
          "Built a churn model on the public Kaggle Bank Customer Churn dataset (10,000 customers) and connected it to a retention decision. Instead of picking the model with the best ROC-AUC, the project selects and evaluates it by the profit of the campaign it recommends.",
          "A Streamlit app scores the customer base and recalculates the contact list when the campaign cost or the assumed success rate changes. Every financial figure is a simulation under explicit assumptions, not observed bank revenue.",
        ],
        problem: [
          "Ranking customers by churn probability ignores how much value a call could preserve, and a fixed 0.5 threshold doesn’t respond to changes in campaign cost or effectiveness. The question is which customers to contact to maximize the expected benefit of a retention campaign.",
        ],
        solution: [
          "Estimated each customer’s annual value as 0.025 × balance + 80 × products + 150 × credit card indicator, with balance capped at the training set’s 99th percentile. The coefficients are illustrative assumptions, and the result is annual revenue, not full customer lifetime value.",
          "A customer is recommended for contact only when P(churn) × value × success rate − contact cost is positive, and recommendations are ranked by that expected benefit. Setting the success rate to zero correctly recommends no campaign at all.",
        ],
        methodology: [
          { title: "Stratified 60/20/20 split", description: "6,000 training, 2,000 validation and 2,000 test customers, reproducible with a fixed seed." },
          { title: "Three calibrated candidates", description: "Logistic Regression, Random Forest and XGBoost, each wrapped in 3-fold sigmoid calibration fitted inside the training set. Imputation, p99 caps, scaling and encoding are fitted within each fold." },
          { title: "Selection by economic outcome", description: "The selected model is the one whose contact policy yields the highest simulated profit on validation. No threshold is tuned on the test set." },
          { title: "Held-out evaluation with baselines", description: "The selected model is evaluated once on the test set against no action, contacting everyone and a random selection of the same size (using its analytical expectation)." },
          { title: "Tested pipeline", description: "17 unit tests on synthetic data cover the split, the transformations, the profit definitions and the app; GitHub Actions runs them on Python 3.11." },
        ],
        metrics: [
          { value: "10,000", label: "customers analyzed" },
          { value: "0.855", label: "ROC-AUC (held-out test)", highlight: true },
          { value: "0.698", label: "Average Precision (held-out test)", highlight: true },
          { value: "31.5%", label: "fewer contacts than contacting everyone" },
          { value: "US$6,405", label: "more simulated incremental profit than contacting everyone", highlight: true },
        ],
        resultsNote:
          "Financial results are simulations under explicit assumptions (US$15 per contact, 30% retention success). They are not observed bank revenue or causal effects, and annual customer value is not full CLV.",
        comparison: {
          columns: ["Policy", "Contacts", "Cost", "Simulated incremental profit"],
          rows: [
            ["No action", "0", "US$0", "US$0"],
            ["Contact everyone", "2,000", "US$30,000", "US$271,627.87"],
            ["Random, same coverage (expected)", "1,370", "US$20,550", "US$186,065.09"],
            ["XGBoost + economic policy", "1,370", "US$20,550", "US$278,032.87"],
          ],
          note: "Held-out test set: 2,000 customers, 407 of them churners. Assumptions: US$15 per contact and a 30% retention success rate.",
        },
        insights: [
          "The policy contacts 1,370 of 2,000 test customers, 630 fewer than contacting everyone, for US$6,405 more simulated profit.",
          "Against a random selection of the same size, it adds US$91,967.78 in expected simulated profit.",
          "Test Brier score: 0.104.",
          "XGBoost beat Random Forest by only about US$54 of simulated profit on validation. That gap is too small to claim one model is better: results come from a single fixed split without confidence intervals.",
        ],
        limitations: [
          "There is no intervention data: retention success is a single assumed rate, not a causal estimate. The project predicts churn and simulates decisions; it doesn’t show that a call causes retention.",
          "Annual customer value omits lifetime horizon, discounting, full costs and differences between offers.",
          "The split is random, so it doesn’t demonstrate stability over time or generalization to another bank.",
          "Calibration is fitted with cross-validation but still needs evaluation by segment and out of sample.",
          "The model uses geography and gender, and no fairness assessment has been done.",
          "The app is local, with no authentication or controls for a real customer base.",
        ],
        heroImage: {
          alt: "Retention Copilot Streamlit app (Spanish interface): campaign parameters in the sidebar, a simulated campaign recommendation with customers to contact, expected preserved revenue, campaign cost and expected incremental benefit, and the start of a call list prioritized by churn probability.",
          caption: "Interactive scenario simulator. Dashboard figures change with campaign assumptions and are simulated; the evaluated holdout results are reported separately below.",
        },
      },
      es: {
        category: "Ciencia de datos y ML · Banca",
        description: "Predicción de churn convertida en una decisión de retención: a quién contactar, priorizado por beneficio esperado.",
        overview: [
          "Desarrollé un modelo de churn sobre el dataset público Bank Customer Churn de Kaggle (10.000 clientes) y lo conecté con una decisión de retención. En lugar de elegir el modelo con mejor ROC-AUC, el proyecto lo selecciona y lo evalúa según el beneficio de la campaña que recomienda.",
          "Una app en Streamlit puntúa la base de clientes y recalcula la lista de contactos cuando cambian el costo de la campaña o la tasa de éxito supuesta. Todas las cifras financieras son simulaciones bajo supuestos explícitos, no ingresos observados de un banco.",
        ],
        problem: [
          "Ordenar a los clientes por probabilidad de abandono ignora cuánto valor podría preservar una llamada, y un umbral fijo de 0,5 no responde a cambios en el costo o la eficacia de la campaña. La pregunta es a qué clientes contactar para maximizar el beneficio esperado de una campaña de retención.",
        ],
        solution: [
          "Estimé el valor anual de cada cliente como 0,025 × saldo + 80 × productos + 150 × indicador de tarjeta de crédito, con el saldo limitado al percentil 99 del conjunto de entrenamiento. Los coeficientes son supuestos ilustrativos y el resultado es ingreso anual, no el valor de vida completo del cliente.",
          "Un cliente se recomienda para contacto solo cuando P(abandono) × valor × tasa de éxito − costo del contacto es positivo, y las recomendaciones se ordenan por ese beneficio esperado. Con una tasa de éxito de cero, el sistema recomienda correctamente no hacer campaña.",
        ],
        methodology: [
          { title: "División estratificada 60/20/20", description: "6.000 clientes de entrenamiento, 2.000 de validación y 2.000 de prueba, reproducible con una semilla fija." },
          { title: "Tres candidatos calibrados", description: "Regresión logística, Random Forest y XGBoost, cada uno con calibración sigmoide de 3 folds ajustada dentro del entrenamiento. La imputación, los límites p99, el escalado y la codificación se ajustan dentro de cada fold." },
          { title: "Selección por resultado económico", description: "Se elige el modelo cuya política de contacto logra el mayor beneficio simulado en validación. No se ajusta ningún umbral sobre el conjunto de prueba." },
          { title: "Evaluación reservada con líneas base", description: "El modelo elegido se evalúa una sola vez en prueba frente a no actuar, contactar a todos y una selección aleatoria del mismo tamaño (con su esperanza analítica)." },
          { title: "Pipeline con pruebas", description: "17 pruebas unitarias con datos sintéticos cubren la división, las transformaciones, las definiciones de beneficio y la app; GitHub Actions las ejecuta en Python 3.11." },
        ],
        metrics: [
          { value: "10.000", label: "clientes analizados" },
          { value: "0,855", label: "ROC-AUC (conjunto de prueba)", highlight: true },
          { value: "0,698", label: "Average Precision (conjunto de prueba)", highlight: true },
          { value: "31,5%", label: "menos contactos que contactar a todos" },
          { value: "US$6.405", label: "más de beneficio incremental simulado que contactar a todos", highlight: true },
        ],
        resultsNote:
          "Los resultados financieros son simulaciones bajo supuestos explícitos (US$15 por contacto, 30% de éxito de retención). No son ingresos observados de un banco ni efectos causales, y el valor anual del cliente no es un CLV completo.",
        comparison: {
          columns: ["Política", "Contactos", "Costo", "Beneficio incremental simulado"],
          rows: [
            ["No actuar", "0", "US$0", "US$0"],
            ["Contactar a todos", "2.000", "US$30.000", "US$271.627,87"],
            ["Azar, misma cobertura (esperanza)", "1.370", "US$20.550", "US$186.065,09"],
            ["XGBoost + política económica", "1.370", "US$20.550", "US$278.032,87"],
          ],
          note: "Conjunto de prueba reservado: 2.000 clientes, 407 de ellos con abandono. Supuestos: US$15 por contacto y 30% de éxito de retención.",
        },
        insights: [
          "La política contacta a 1.370 de los 2.000 clientes de prueba, 630 menos que contactar a todos, con US$6.405 más de beneficio simulado.",
          "Frente a una selección aleatoria del mismo tamaño, suma US$91.967,78 de beneficio simulado esperado.",
          "Brier score en prueba: 0,104.",
          "XGBoost superó a Random Forest por solo unos US$54 de beneficio simulado en validación. Esa diferencia es demasiado pequeña para afirmar que un modelo es mejor: los resultados vienen de una única partición fija y sin intervalos de confianza.",
        ],
        limitations: [
          "No hay datos de intervención: el éxito de retención es una tasa supuesta, no una estimación causal. El proyecto predice abandono y simula decisiones; no demuestra que una llamada cause la retención.",
          "El valor anual omite el horizonte de vida, el descuento, los costos completos y las diferencias entre ofertas.",
          "La división es aleatoria, así que no demuestra estabilidad en el tiempo ni generalización a otro banco.",
          "La calibración se ajusta con validación cruzada, pero aún necesita evaluación por segmentos y fuera de muestra.",
          "El modelo usa geografía y género, y no se ha hecho una evaluación de equidad.",
          "La app es local, sin autenticación ni controles para una base de clientes real.",
        ],
        heroImage: {
          alt: "App de Retention Copilot en Streamlit: parámetros de la campaña en la barra lateral, una recomendación de campaña simulada con clientes a contactar, ingreso anual preservado esperado, costo de campaña y beneficio incremental esperado, y el inicio de una lista de llamadas priorizada por probabilidad de abandono.",
          caption: "Simulador interactivo de escenarios. Las cifras del dashboard cambian con los supuestos de la campaña y son simuladas; los resultados evaluados en el conjunto de prueba reservado se reportan por separado más abajo.",
        },
      },
    },
  },
  {
    slug: "vendor-performance-analysis",
    title: "Vendor Performance Analysis",
    repositoryUrl: `${github}/Vendor_Performance_Analysis-sql-python-powerbi`,
    technologies: ["Python", "pandas", "SQLite", "SQL", "Jupyter", "Matplotlib", "Seaborn", "SciPy", "pytest", "Power BI"],
    heroImage: { src: "/projects/vendor-performance-analysis/overview.png", width: 2450, height: 1464, tone: "light" },
    copy: {
      en: {
        category: "Analytics & BI · Retail",
        description: "A vendor-brand data model in SQLite, statistical analysis in Python and a Power BI dashboard for purchasing, sales and inventory.",
        overview: [
          "Analyzed vendor and brand performance for a retail and wholesale business from purchase, sales, price and freight records. Raw CSVs are loaded into SQLite, aggregated into a vendor-brand summary table, analyzed in Jupyter and presented in a Power BI dashboard.",
          "The raw data isn’t distributed with the repository, so the project ships a data contract that describes the expected files and columns.",
        ],
        problem: [
          "Which vendors and brands drive sales, purchasing spend and gross profit? How concentrated is purchasing among the largest suppliers? Which products combine low sales with high margins, where is capital tied up in slow-moving inventory, and how does order size relate to unit cost?",
        ],
        solution: [
          "Built the summary at vendor-brand grain with SQL CTEs. Price records are matched on both vendor and brand, so a brand sold by several vendors isn’t counted twice.",
          "Allocated each vendor’s freight across its brands in proportion to purchase dollars, so the allocated amounts still add up to the vendor total. A pytest regression test checks both rules: no duplicated purchases and freight that reconciles.",
          "Kept every metric explicit: gross profit, net profit after allocated freight, profit margin, stock turnover and sales-to-purchase ratio.",
        ],
        methodology: [
          { title: "Ingestion", description: "Python scripts load the raw CSVs into a local SQLite database and log each table." },
          { title: "Vendor-brand summary", description: "A CTE query combines purchases, prices, sales and invoices into one row per vendor and brand." },
          { title: "Cleaning and filtering", description: "Types and text are standardized. For the analysis, rows with non-positive profit or margin and zero sales are excluded: 8,564 of 10,692 rows remain." },
          { title: "Exploratory and statistical analysis", description: "Distributions, outliers, correlations, vendor concentration, turnover, 95% confidence intervals and a t-test on margins, in Jupyter." },
          { title: "Power BI dashboard", description: "KPIs, purchase contribution by vendor, top vendors and brands by sales, low-turnover vendors and low-sales, high-margin brands." },
        ],
        metrics: [
          { value: "65.69%", label: "of purchase dollars from the top 10 vendors" },
          { value: "US$2.71M", label: "estimated capital tied up in unsold inventory" },
          { value: "198", label: "low-sales, high-margin vendor-brand rows" },
        ],
        resultsNote:
          "These findings are descriptive. They come from the notebook analysis of the original data, which isn’t included in the repository.",
        insights: [
          "The top 10 vendors account for 65.69% of purchase dollars, so purchasing is concentrated in a small group of suppliers.",
          "About US$2.71M is estimated to be tied up in unsold inventory (purchased minus sold units × purchase price). It’s an approximation: purchase and sales periods would need to be aligned to treat it as exact.",
          "198 vendor-brand rows fall in the bottom 15% of sales and the top 15% of margin, the project’s thresholds for a closer look at pricing or promotion.",
          "Rows in the top sales quartile average a 31.18% margin (95% CI 30.74–31.61%) versus 41.57% (40.50–42.64%) in the bottom quartile. The difference is statistically significant, but it describes the two groups; it doesn’t explain why.",
          "Large orders show a lower average unit cost than small ones (US$10.78 vs US$39.07 per unit). This is an association that doesn’t control for product mix, not a measured saving.",
        ],
        limitations: [
          "Without the raw data, the figures can’t be reproduced from the repository alone.",
          "Correlations, group comparisons and order-size patterns are descriptive and don’t establish causes.",
          "Unsold inventory is estimated from purchased minus sold quantities and assumes aligned periods.",
          "Margin groups are defined on vendor-brand rows by sales quartile, not on vendors as whole entities.",
        ],
        heroImage: {
          alt: "Power BI Vendor Performance Dashboard with KPI cards for total sales, purchases, gross profit, profit margin and unsold capital; purchase contribution by top vendors; top vendors and brands by sales; low-performing vendors; and a scatter plot of brand profit margin versus sales.",
        },
      },
      es: {
        category: "Analítica y BI · Retail",
        description: "Un modelo de datos por proveedor y marca en SQLite, análisis estadístico en Python y un dashboard de Power BI para compras, ventas e inventario.",
        overview: [
          "Analicé el desempeño de proveedores y marcas de un negocio minorista y mayorista a partir de registros de compras, ventas, precios y fletes. Los CSV en bruto se cargan en SQLite, se agregan en una tabla resumen por proveedor y marca, se analizan en Jupyter y se presentan en un dashboard de Power BI.",
          "Los datos en bruto no se distribuyen con el repositorio, así que el proyecto incluye un contrato de datos que describe los archivos y columnas esperados.",
        ],
        problem: [
          "¿Qué proveedores y marcas impulsan las ventas, el gasto en compras y la utilidad bruta? ¿Qué tan concentradas están las compras en los proveedores más grandes? ¿Qué productos combinan pocas ventas con márgenes altos, dónde hay capital inmovilizado en inventario de baja rotación y cómo se relaciona el tamaño del pedido con el costo unitario?",
        ],
        solution: [
          "Construí el resumen con granularidad proveedor-marca usando CTEs en SQL. Los precios se cruzan por proveedor y marca, así que una marca vendida por varios proveedores no se cuenta dos veces.",
          "Distribuí el flete de cada proveedor entre sus marcas en proporción a los dólares comprados, de modo que los montos asignados siguen sumando el total del proveedor. Una prueba de regresión con pytest verifica ambas reglas: compras sin duplicar y fletes que cuadran.",
          "Definí cada métrica de forma explícita: utilidad bruta, utilidad neta después del flete asignado, margen, rotación de inventario y relación ventas/compras.",
        ],
        methodology: [
          { title: "Ingesta", description: "Scripts en Python cargan los CSV en bruto a una base SQLite local y registran cada tabla." },
          { title: "Resumen proveedor-marca", description: "Una consulta con CTEs combina compras, precios, ventas y facturas en una fila por proveedor y marca." },
          { title: "Limpieza y filtrado", description: "Se estandarizan tipos y textos. Para el análisis se excluyen filas con utilidad o margen no positivos y sin ventas: quedan 8.564 de 10.692 filas." },
          { title: "Análisis exploratorio y estadístico", description: "Distribuciones, valores atípicos, correlaciones, concentración de proveedores, rotación, intervalos de confianza del 95% y una prueba t sobre márgenes, en Jupyter." },
          { title: "Dashboard en Power BI", description: "KPIs, contribución de compras por proveedor, principales proveedores y marcas por ventas, proveedores de baja rotación y marcas con pocas ventas y alto margen." },
        ],
        metrics: [
          { value: "65,69%", label: "de los dólares comprados viene de los 10 principales proveedores" },
          { value: "US$2,71M", label: "de capital estimado inmovilizado en inventario sin vender" },
          { value: "198", label: "filas proveedor-marca con pocas ventas y alto margen" },
        ],
        resultsNote:
          "Estos hallazgos son descriptivos. Provienen del análisis en notebooks sobre los datos originales, que no se incluyen en el repositorio.",
        insights: [
          "Los 10 principales proveedores concentran el 65,69% de los dólares comprados, así que las compras dependen de un grupo pequeño de proveedores.",
          "Se estiman unos US$2,71M inmovilizados en inventario sin vender (unidades compradas menos vendidas × precio de compra). Es una aproximación: habría que alinear los periodos de compras y ventas para tomarla como exacta.",
          "198 filas proveedor-marca están en el 15% más bajo de ventas y en el 15% más alto de margen, los umbrales del proyecto para revisar precios o promociones.",
          "Las filas del cuartil superior de ventas tienen un margen promedio de 31,18% (IC 95%: 30,74–31,61%) frente a 41,57% (40,50–42,64%) en el cuartil inferior. La diferencia es estadísticamente significativa, pero describe a los dos grupos; no explica la causa.",
          "Los pedidos grandes muestran un costo unitario promedio menor que los pequeños (US$10,78 frente a US$39,07 por unidad). Es una asociación que no controla por la mezcla de productos, no un ahorro medido.",
        ],
        limitations: [
          "Sin los datos en bruto, las cifras no se pueden reproducir solo con el repositorio.",
          "Las correlaciones, las comparaciones entre grupos y los patrones por tamaño de pedido son descriptivos y no establecen causas.",
          "El inventario sin vender se estima con unidades compradas menos vendidas y supone periodos alineados.",
          "Los grupos de margen se definen sobre filas proveedor-marca por cuartil de ventas, no sobre proveedores completos.",
        ],
        heroImage: {
          alt: "Dashboard de Power BI Vendor Performance con tarjetas de ventas totales, compras, utilidad bruta, margen y capital sin vender; contribución de compras de los principales proveedores; principales proveedores y marcas por ventas; proveedores de bajo desempeño; y un diagrama de dispersión del margen de cada marca frente a sus ventas.",
        },
      },
    },
  },
  {
    slug: "stock-etl-pipeline",
    title: "Stock ETL Pipeline",
    repositoryUrl: `${github}/stock-etl-pipeline`,
    technologies: ["Python", "pandas", "yfinance", "BigQuery", "FastAPI", "Docker", "Cloud Run", "GitHub Actions", "Streamlit", "Plotly", "Anthropic Claude API"],
    heroImage: { src: "/projects/stock-etl-pipeline/overview.png", width: 3412, height: 1960, tone: "dark" },
    copy: {
      en: {
        category: "Cloud & Data Engineering · Markets",
        description: "A scheduled ETL from Yahoo Finance into BigQuery for 31 Colombian and U.S. tickers, served through FastAPI, Streamlit and a Claude agent.",
        overview: [
          "Built a scheduled ETL that pulls daily and hourly market data for 31 tickers from Yahoo Finance and loads it into BigQuery. The set covers Colombian listings (BVC shares, NYSE and NASDAQ ADRs, and the COLCAP ETF) and U.S. stocks.",
          "Everything downstream reads the same BigQuery model through a FastAPI service on Cloud Run: a Streamlit dashboard and a chat agent built on the Anthropic Claude API that calls the API’s endpoints as tools.",
        ],
        solution: [
          "Modeled prices as fact tables plus a ticker dimension, so company metadata can change without rewriting price history.",
          "Cleaned and typed the data in pandas before it reaches BigQuery, then loaded it through a temporary table and a MERGE on date and ticker. Running the pipeline twice on the same day doesn’t duplicate rows.",
          "Scheduled the pipeline with GitHub Actions instead of Cloud Scheduler, which keeps the schedule versioned with the code and the run history visible in the repository.",
        ],
        architecture: [
          { title: "Schedule", description: "A GitHub Actions workflow runs the pipeline every day at 22:00 UTC, after the BVC, NYSE and NASDAQ closes, and it can also be triggered manually." },
          { title: "Extract and transform", description: "yfinance downloads daily and hourly bars; pandas renames, casts and drops incomplete rows. A backfill mode loads history from a given date, and hourly history is capped at Yahoo’s limit." },
          { title: "BigQuery model", description: "Daily and hourly fact tables loaded with MERGE, a ticker dimension rewritten from a single source of truth, a metrics table rebuilt in SQL with window functions (daily return, 20-day moving average, 20-day volatility) and two views with Colombia time and ticker metadata." },
          { title: "API layer", description: "FastAPI with 8 GET endpoints over parameterized BigQuery queries and typed response models, packaged with Docker and deployed to Cloud Run." },
          { title: "Dashboard and agent", description: "A Streamlit and Plotly dashboard consumes the API: KPIs, candlesticks with a 20-day moving average, volume, intraday data and top movers. A chat page uses Claude with tool use, where each API endpoint is a tool the model can call." },
        ],
        resultsTitle: "What it covers",
        insights: [
          "31 tickers: 24 Colombian listings (BVC shares, NYSE and NASDAQ ADRs, and the COLCAP ETF) and 7 U.S. stocks.",
          "4 BigQuery tables and 2 views, loaded by a daily scheduled run.",
          "8 GET endpoints: a health check plus tickers, prices, intraday bars, metrics, top movers and a market summary.",
        ],
        limitations: [
          "Data comes from Yahoo Finance through yfinance, an unofficial source, and hourly history is limited to roughly the last 730 days.",
          "Prices mix USD (ADRs and U.S. stocks) and COP (BVC listings), so comparisons need the currency from the ticker dimension.",
          "There are no automated tests yet.",
          "The API is public and unauthenticated.",
          "Staging raw files in Cloud Storage is on the roadmap but not implemented.",
        ],
        heroImage: {
          alt: "Stock ETL Pipeline Streamlit dashboard (Spanish interface) for Davivienda preferred shares (PFDAVVNDA.CL): latest close, daily return, 20-day moving average and 20-day volatility, above a candlestick price chart with a 20-day moving average.",
        },
      },
      es: {
        category: "Cloud e ingeniería de datos · Mercados",
        description: "Un ETL programado de Yahoo Finance a BigQuery para 31 tickers de Colombia y EE. UU., servido con FastAPI, Streamlit y un agente con Claude.",
        overview: [
          "Construí un ETL programado que extrae datos de mercado diarios y por hora de 31 tickers desde Yahoo Finance y los carga en BigQuery. El conjunto incluye instrumentos colombianos (acciones de la BVC, ADRs en NYSE y NASDAQ, y el ETF COLCAP) y acciones de EE. UU.",
          "Todo lo que viene después lee el mismo modelo de BigQuery a través de un servicio FastAPI en Cloud Run: un dashboard en Streamlit y un agente conversacional construido sobre la API de Anthropic Claude que llama a los endpoints de la API como herramientas.",
        ],
        solution: [
          "Modelé los precios como tablas de hechos más una dimensión de tickers, para que los datos de cada empresa puedan cambiar sin reescribir el historial de precios.",
          "Limpié y tipé los datos en pandas antes de que lleguen a BigQuery, y los cargué mediante una tabla temporal y un MERGE por fecha y ticker. Ejecutar el pipeline dos veces el mismo día no duplica filas.",
          "Programé el pipeline con GitHub Actions en lugar de Cloud Scheduler, así la programación queda versionada junto al código y el historial de ejecuciones es visible en el repositorio.",
        ],
        architecture: [
          { title: "Programación", description: "Un workflow de GitHub Actions ejecuta el pipeline todos los días a las 22:00 UTC, después del cierre de la BVC, NYSE y NASDAQ, y también se puede lanzar manualmente." },
          { title: "Extracción y transformación", description: "yfinance descarga barras diarias y por hora; pandas renombra, tipa y descarta filas incompletas. Un modo de backfill carga historia desde una fecha dada, y el historial por hora se limita al máximo que permite Yahoo." },
          { title: "Modelo en BigQuery", description: "Tablas de hechos diaria y horaria cargadas con MERGE, una dimensión de tickers que se reescribe desde una única fuente de verdad, una tabla de métricas recalculada en SQL con funciones de ventana (retorno diario, media móvil de 20 días, volatilidad de 20 días) y dos vistas con hora de Colombia y datos del ticker." },
          { title: "Capa de API", description: "FastAPI con 8 endpoints GET sobre consultas parametrizadas a BigQuery y modelos de respuesta tipados, empaquetada con Docker y desplegada en Cloud Run." },
          { title: "Dashboard y agente", description: "Un dashboard en Streamlit y Plotly consume la API: KPIs, velas con media móvil de 20 días, volumen, datos intradía y los mayores movimientos. Una página de chat usa Claude con tool use, donde cada endpoint de la API es una herramienta que el modelo puede llamar." },
        ],
        resultsTitle: "Alcance",
        insights: [
          "31 tickers: 24 instrumentos colombianos (acciones de la BVC, ADRs en NYSE y NASDAQ, y el ETF COLCAP) y 7 acciones de EE. UU.",
          "4 tablas y 2 vistas en BigQuery, cargadas por una ejecución diaria programada.",
          "8 endpoints GET: uno de estado del servicio más tickers, precios, barras intradía, métricas, mayores movimientos y un resumen del mercado.",
        ],
        limitations: [
          "Los datos vienen de Yahoo Finance a través de yfinance, una fuente no oficial, y el historial por hora se limita a unos 730 días.",
          "Los precios mezclan USD (ADRs y acciones de EE. UU.) y COP (instrumentos de la BVC), así que las comparaciones necesitan la moneda de la dimensión de tickers.",
          "Todavía no hay pruebas automatizadas.",
          "La API es pública y no tiene autenticación.",
          "Guardar los archivos en bruto en Cloud Storage está en el roadmap, pero no está implementado.",
        ],
        heroImage: {
          alt: "Dashboard de Stock ETL Pipeline en Streamlit para la acción preferencial de Davivienda (PFDAVVNDA.CL): último cierre, retorno diario, media móvil de 20 días y volatilidad de 20 días, sobre un gráfico de velas con media móvil de 20 días.",
        },
      },
    },
  },
  {
    slug: "medical-chatbot",
    title: "Medical Chatbot with LLMs",
    repositoryUrl: `${github}/Medical-Chatbot-with-LLMs`,
    technologies: ["Python", "LangChain", "HuggingFace", "Pinecone", "GPT-4o", "Flask", "Docker", "AWS ECR", "AWS EC2", "GitHub Actions"],
    heroImage: { src: "/projects/medical-chatbot/overview.png", width: 1556, height: 1102, tone: "light" },
    copy: {
      en: {
        category: "Applied AI & GenAI · RAG",
        description: "A portfolio RAG prototype that answers general medical questions from a reference book, built with LangChain, Pinecone and GPT-4o.",
        status: "Portfolio RAG prototype",
        notice: "Educational portfolio prototype. It is not a clinical tool: it doesn’t provide diagnosis or treatment recommendations and isn’t production healthcare software.",
        overview: [
          "Implemented a retrieval-augmented chatbot as an educational project: GPT-4o answers questions using passages retrieved from a medical reference book indexed in Pinecone.",
          "The project covers the path from document ingestion to a containerized Flask app, with a GitHub Actions workflow that builds the Docker image, pushes it to Amazon ECR and runs it on an EC2 instance.",
        ],
        solution: [
          "The system prompt tells the model to answer from the retrieved context, to say when it doesn’t know, and to keep answers to three sentences.",
        ],
        architecture: [
          { title: "Ingestion", description: "DirectoryLoader and PyPDFLoader read the source PDF, and each page keeps only its source as metadata." },
          { title: "Chunking", description: "RecursiveCharacterTextSplitter with 500-character chunks and a 20-character overlap." },
          { title: "Embeddings and vector store", description: "HuggingFace all-MiniLM-L6-v2 embeddings (384 dimensions) stored in a Pinecone serverless index with cosine similarity." },
          { title: "Retrieval and generation", description: "Similarity search returns the top 3 chunks, and a LangChain retrieval chain passes them to GPT-4o with the system prompt." },
          { title: "App and deployment", description: "Flask serves the chat page and a message endpoint. GitHub Actions builds the Docker image, pushes it to Amazon ECR and runs it on EC2 through a self-hosted runner." },
        ],
        limitations: [
          "There is no evaluation of retrieval quality or answer quality.",
          "Answers rely on a single reference source, which isn’t redistributed with the repository.",
          "Retrieved passages aren’t shown to the user as citations.",
          "There is no clinical validation. It isn’t intended for diagnosis or treatment recommendations and isn’t production healthcare software.",
        ],
        heroImage: {
          alt: "MediGuide Chat interface from the medical RAG prototype, showing an education-only disclaimer and a sample conversation answering general questions about SARS and VSV.",
          caption: "Prototype chat interface. Educational use only; not clinical decision support.",
        },
      },
      es: {
        category: "IA aplicada y GenAI · RAG",
        description: "Un prototipo RAG de portafolio que responde preguntas médicas generales a partir de un libro de referencia, construido con LangChain, Pinecone y GPT-4o.",
        status: "Prototipo RAG de portafolio",
        notice: "Prototipo educativo de portafolio. No es una herramienta clínica: no ofrece diagnósticos ni recomendaciones de tratamiento y no es software de salud en producción.",
        overview: [
          "Implementé un chatbot con generación aumentada por recuperación como proyecto educativo: GPT-4o responde preguntas usando fragmentos recuperados de un libro de referencia médica indexado en Pinecone.",
          "El proyecto cubre el recorrido desde la ingesta de documentos hasta una app Flask en contenedor, con un workflow de GitHub Actions que construye la imagen Docker, la sube a Amazon ECR y la ejecuta en una instancia EC2.",
        ],
        solution: [
          "El prompt de sistema le indica al modelo que responda con el contexto recuperado, que diga cuándo no sabe algo y que limite sus respuestas a tres oraciones.",
        ],
        architecture: [
          { title: "Ingesta", description: "DirectoryLoader y PyPDFLoader leen el PDF de origen, y cada página conserva solo su fuente como metadato." },
          { title: "Fragmentación", description: "RecursiveCharacterTextSplitter con fragmentos de 500 caracteres y una superposición de 20." },
          { title: "Embeddings y base vectorial", description: "Embeddings all-MiniLM-L6-v2 de HuggingFace (384 dimensiones) guardados en un índice serverless de Pinecone con similitud coseno." },
          { title: "Recuperación y generación", description: "La búsqueda por similitud devuelve los 3 fragmentos más cercanos y una cadena de recuperación de LangChain se los pasa a GPT-4o junto con el prompt de sistema." },
          { title: "App y despliegue", description: "Flask sirve la página de chat y un endpoint de mensajes. GitHub Actions construye la imagen Docker, la sube a Amazon ECR y la ejecuta en EC2 mediante un runner propio." },
        ],
        limitations: [
          "No hay evaluación de la calidad de la recuperación ni de las respuestas.",
          "Las respuestas dependen de una sola fuente de referencia, que no se redistribuye con el repositorio.",
          "Los fragmentos recuperados no se muestran al usuario como citas.",
          "No tiene validación clínica. No está pensado para diagnósticos ni recomendaciones de tratamiento y no es software de salud en producción.",
        ],
        heroImage: {
          alt: "Interfaz MediGuide Chat del prototipo RAG médico, con un aviso de uso solo educativo y una conversación de ejemplo que responde preguntas generales sobre SARS y VSV.",
          caption: "Interfaz de chat del prototipo. Uso educativo únicamente; no es soporte para decisiones clínicas.",
        },
      },
    },
  },
  {
    slug: "bank-loan-analysis",
    title: "Bank Loan Analysis",
    repositoryUrl: `${github}/Bank-Loan-Analysis-using-PowerBI.`,
    technologies: ["Power BI", "DAX", "SQL"],
    heroImage: { src: "/projects/bank-loan-analysis/summary.png", width: 1331, height: 738, tone: "dark" },
    gallery: [
      { src: "/projects/bank-loan-analysis/report-overview.png", width: 1326, height: 745, tone: "dark" },
      { src: "/projects/bank-loan-analysis/details.png", width: 2614, height: 1438, tone: "dark" },
    ],
    copy: {
      en: {
        category: "Analytics & BI · Banking",
        description: "A three-page Power BI report on 38,576 loans from 2021, validated against SQL, from portfolio KPIs down to individual records.",
        overview: [
          "Built a Power BI report on a 2021 loan dataset (38,576 records, 24 fields) that moves from portfolio-level KPIs to loan-level records. SQL queries reproduce the report’s KPIs and the aggregations behind its visuals, including month-to-date and month-over-month figures.",
        ],
        problem: [
          "Give business, risk and collections teams one place to monitor loan origination and portfolio quality, and to drill from the overall picture down to individual loans.",
        ],
        methodology: [
          { title: "Summary page", description: "KPIs for applications, funded amount, amount received, average interest rate and average DTI, each with month-to-date and month-over-month values calculated in DAX, plus good versus bad loan breakdowns and a loan-status table." },
          { title: "Overview page", description: "Monthly trends and funded amount by state, term, employment length, purpose and home ownership, with a selector that switches the measure shown." },
          { title: "Details page", description: "A loan-level table for looking up individual records." },
          { title: "Filters and validation", description: "Filters for state, grade, purpose and good versus bad loans; term, employment length and home ownership appear as breakdown visuals. The SQL file recomputes the KPIs and aggregations used in the report." },
        ],
        metrics: [
          { value: "38,576", label: "loan records (2021)" },
          { value: "US$435,757,075", label: "funded" },
          { value: "US$473,070,933", label: "received in payments" },
          { value: "12.05%", label: "average interest rate" },
          { value: "13.33%", label: "average debt-to-income ratio" },
          { value: "86.18%", label: "good loans (fully paid or current)" },
          { value: "13.82%", label: "charged off (5,333 loans)" },
        ],
        resultsNote:
          "Amount received is total payments collected, principal and interest included; it isn’t profit. Figures describe the 2021 dataset, not a risk model.",
        insights: [
          "Charged-off loans were funded with US$65,532,225 and received US$37,284,763 in payments.",
          "The report shows monthly funded amount rising from US$25M in January to US$54M in December.",
          "36-month loans account for 62.66% of the funded amount, and debt consolidation is the largest loan purpose.",
        ],
        limitations: [
          "One year of data (2021).",
          "Descriptive reporting only: there is no predictive risk model and no causal conclusion.",
          "Amount received includes principal and interest, so it doesn’t measure profitability.",
          "The emp_title field has 1,433 missing values.",
        ],
        heroImage: {
          alt: "Power BI Bank Loan Report, Summary page: KPI cards for total loan applications, funded amount, amount received, average interest rate and average DTI with MTD and MoM values; good and bad loan breakdowns; and a loan-status table.",
          caption: "Summary page.",
        },
        gallery: [
          {
            alt: "Power BI Bank Loan Report, Overview page: funded amount by month, by state on a map, by term, by employment length, by purpose and by home ownership, with a measure selector and filters.",
            caption: "Overview page.",
          },
          {
            alt: "Power BI Bank Loan Report, Details page: KPI cards and a loan-level table with purpose, home ownership, grade, sub-grade, issue date, funded amount, interest rate, installment and amount received, with State, Grade and Good vs Bad Loan filters.",
            caption: "Details page.",
          },
        ],
      },
      es: {
        category: "Analítica y BI · Banca",
        description: "Un reporte de Power BI de tres páginas sobre 38.576 préstamos de 2021, validado con SQL, que va de los KPIs del portafolio al detalle de cada crédito.",
        overview: [
          "Construí un reporte en Power BI sobre un dataset de préstamos de 2021 (38.576 registros, 24 campos) que va de los KPIs del portafolio al detalle de cada crédito. Consultas en SQL reproducen los KPIs del reporte y las agregaciones de sus visuales, incluidas las cifras del mes a la fecha y la variación mensual.",
        ],
        problem: [
          "Dar a los equipos de negocio, riesgo y cobranza un solo lugar para seguir la originación de créditos y la calidad del portafolio, y bajar desde el panorama general hasta cada préstamo.",
        ],
        methodology: [
          { title: "Página Summary", description: "KPIs de solicitudes, monto desembolsado, monto recibido, tasa de interés promedio y DTI promedio, cada uno con valores del mes a la fecha y variación mensual calculados en DAX, además de la división entre préstamos buenos y malos y una tabla por estado del préstamo." },
          { title: "Página Overview", description: "Tendencias mensuales y monto desembolsado por estado, plazo, antigüedad laboral, propósito y tipo de vivienda, con un selector para cambiar la medida mostrada." },
          { title: "Página Details", description: "Una tabla a nivel de préstamo para consultar registros individuales." },
          { title: "Filtros y validación", description: "Filtros por estado, grado, propósito y préstamo bueno o malo; el plazo, la antigüedad laboral y el tipo de vivienda aparecen como visuales de desglose. El archivo SQL recalcula los KPIs y las agregaciones usadas en el reporte." },
        ],
        metrics: [
          { value: "38.576", label: "registros de préstamos (2021)" },
          { value: "US$435.757.075", label: "desembolsados" },
          { value: "US$473.070.933", label: "recibidos en pagos" },
          { value: "12,05%", label: "tasa de interés promedio" },
          { value: "13,33%", label: "relación deuda/ingreso promedio" },
          { value: "86,18%", label: "préstamos buenos (pagados o al día)" },
          { value: "13,82%", label: "castigados (5.333 préstamos)" },
        ],
        resultsNote:
          "El monto recibido es el total de pagos cobrados, con capital e intereses; no es utilidad. Las cifras describen el dataset de 2021, no un modelo de riesgo.",
        insights: [
          "Los préstamos castigados se desembolsaron por US$65.532.225 y recibieron US$37.284.763 en pagos.",
          "El reporte muestra el monto desembolsado mensual subiendo de US$25M en enero a US$54M en diciembre.",
          "Los préstamos a 36 meses representan el 62,66% del monto desembolsado, y la consolidación de deudas es el propósito más frecuente.",
        ],
        limitations: [
          "Un solo año de datos (2021).",
          "Es un reporte descriptivo: no hay modelo predictivo de riesgo ni conclusiones causales.",
          "El monto recibido incluye capital e intereses, así que no mide rentabilidad.",
          "El campo emp_title tiene 1.433 valores faltantes.",
        ],
        heroImage: {
          alt: "Reporte Bank Loan de Power BI, página Summary: tarjetas de KPI con total de solicitudes, monto desembolsado, monto recibido, tasa de interés promedio y DTI promedio con valores MTD y MoM; división de préstamos buenos y malos; y una tabla por estado del préstamo.",
          caption: "Página Summary.",
        },
        gallery: [
          {
            alt: "Reporte Bank Loan de Power BI, página Overview: monto desembolsado por mes, por estado en un mapa, por plazo, por antigüedad laboral, por propósito y por tipo de vivienda, con un selector de medida y filtros.",
            caption: "Página Overview.",
          },
          {
            alt: "Reporte Bank Loan de Power BI, página Details: tarjetas de KPI y una tabla por préstamo con propósito, tipo de vivienda, grado, subgrado, fecha de emisión, monto desembolsado, tasa de interés, cuota y monto recibido, con filtros de estado, grado y préstamo bueno o malo.",
            caption: "Página Details.",
          },
        ],
      },
    },
  },
  {
    slug: "fraudstream",
    title: "FraudStream ML",
    repositoryUrl: `${github}/FraudStreamML`,
    featured: true,
    technologies: ["Python 3.12", "pandas", "scikit-learn", "Pandera", "FastAPI", "PostgreSQL 17", "Psycopg", "Docker Compose", "uv", "pytest", "Ruff", "GitHub Actions"],
    heroImage: { src: "/projects/fraudstream/dashboard.png", width: 3380, height: 1586, tone: "dark" },
    copy: {
      en: {
        category: "Data Science & ML · Fraud detection · MLOps",
        description: "A reproducible fraud scoring workflow that carries synthetic PaySim transactions through temporal evaluation, online and batch inference, persistence and drift checks.",
        status: "Local inference, batch and monitoring pipeline",
        notice: "Portfolio engineering project using synthetic PaySim transactions. It is not a deployed bank fraud service, and the frozen model bundle is not distributed in the repository.",
        overview: [
          "FraudStream ML demonstrates the lifecycle of a transaction fraud model: validate the source data, preserve a reproducible snapshot, train and freeze a model with time-aware evaluation, score transactions online or in batches, and inspect distribution changes.",
          "The project uses PaySim, a simulator of financial transactions. Local inference, batch, monitoring and PostgreSQL persistence have been exercised with synthetic data; Docker Compose, a local scheduler and GitHub Actions checks are included.",
        ],
        problem: [
          "A fraud score is only useful when its inputs and model can be traced, the test set remains protected from model selection, and inference outputs can be inspected later. This project makes those steps explicit while keeping the demo clearly separate from real financial operations.",
        ],
        solution: [
          "The pipeline validates PaySim data in blocks, records hashed snapshots, builds features without labels or policy signals, and uses chronological train, validation and held-out test periods. Candidate selection and the threshold are frozen before the test split is opened.",
          "A shared scoring contract supports the FastAPI endpoint and an idempotent CSV batch flow. Verified predictions can be written transactionally to PostgreSQL, while scheduled checks compare incoming data and scores with a training reference.",
        ],
        architecture: [
          { title: "Source and data contracts", description: "A PaySim CSV is checked in blocks with Pandera contracts and profiling. A reproducible snapshot and SHA-256 manifests preserve the source used by the run." },
          { title: "Features and temporal splits", description: "Transaction features are separated from labels and policy signals, then divided by simulation step into train (1–520), validation (521–631) and held-out test (632–743)." },
          { title: "Model selection and frozen artifacts", description: "Experiments are selected using validation metrics. The chosen HistGradientBoosting model uses the `without_step` feature variant; model artifacts remain local and are not shipped in Git." },
          { title: "Online and batch inference", description: "FastAPI exposes `POST /v1/score`. Batch scoring reads CSV rows with `record_id,type,amount`, uses stable identifiers and hashes, and supports idempotent retries." },
          { title: "Prediction store", description: "A versioned PostgreSQL schema stores verified predictions with transactional writes and foreign-key integrity. The repository limits this integration path to demonstrations and test databases." },
          { title: "Monitoring and operation", description: "A local scheduler runs synthetic-input checks hourly and monitoring daily. PSI for amounts and scores, categorical distance and alert rate are compared with a training reference; batches under 1,000 rows are marked insufficient." },
        ],
        methodology: [
          { title: "Dataset coverage", description: "The PaySim snapshot contains 6,362,620 simulated transactions. The temporal split assigns 6,082,007 rows to training, 191,147 to validation and 89,466 to the reserved test period." },
          { title: "Leakage-aware selection", description: "Features and policy signals are kept separate from labels; model and threshold selection use validation only. The held-out test is evaluated once after the selection is frozen." },
          { title: "Metric choice", description: "Average Precision is reported for the highly imbalanced classification task alongside precision, recall and F1 at the threshold selected in validation." },
          { title: "Automated checks", description: "The repository includes unit and PostgreSQL integration tests, Ruff checks, lockfile validation and GitHub Actions CI. Integration tests use a separate disposable database." },
        ],
        metrics: [
          { value: "6,362,620", label: "synthetic PaySim transactions" },
          { value: "0.3560", label: "Average Precision · held-out test", highlight: true },
          { value: "74.07%", label: "precision · held-out test" },
          { value: "23.96%", label: "recall · held-out test" },
          { value: "36.21%", label: "F1 · held-out test" },
        ],
        resultsNote: "These are frozen historical metrics on synthetic PaySim data, not live operating results or expected performance at a financial institution. Risk score is not a calibrated probability.",
        insights: [
          "The test split contains 89,466 transactions from later simulation steps and is kept out of model and threshold selection.",
          "At the validation-selected threshold, test precision is 74.07% and recall is 23.96%; the model does not detect every fraudulent transaction.",
          "The full dataset has 8,213 simulated frauds (about 0.129% prevalence), and prevalence changes across temporal segments.",
        ],
        limitations: [
          "PaySim is synthetic and does not represent a bank’s customers, fraud patterns or operational performance.",
          "The trained bundle and source snapshot are local artifacts, not included in the public repository; a real inference run requires the documented verified bundle.",
          "There are no delayed operational labels or production measurements. Drift signals do not by themselves prove a loss in model performance.",
          "The monitoring reference is a deterministic in-sample sample from training. PSI and related comparisons indicate distribution change, not causal impact.",
          "The scheduler is local and runs only while its process and dependencies are available; it is not a managed cloud service.",
          "The GitHub Actions workflow validates code and tests; it does not deploy the service or consume the private model bundle.",
        ],
        heroImage: {
          alt: "FraudStream ML local risk desk: FastAPI readiness, the frozen HistGradientBoosting selection and historical PaySim test metrics for average precision, precision and recall.",
          caption: "Authentic local project capture. The API status is local, and the displayed model metrics are a frozen synthetic benchmark rather than live financial results.",
        },
      },
      es: {
        category: "Ciencia de datos y ML · Detección de fraude · MLOps",
        description: "Flujo reproducible de scoring de fraude que lleva transacciones sintéticas de PaySim por evaluación temporal, inferencia online y batch, persistencia y monitoreo de drift.",
        status: "Pipeline local de inferencia, lotes y monitoreo",
        notice: "Proyecto de ingeniería de portafolio con transacciones sintéticas PaySim. No es un servicio bancario de fraude desplegado y el bundle congelado del modelo no se distribuye en el repositorio.",
        overview: [
          "FraudStream ML muestra el ciclo de vida de un modelo de fraude transaccional: validar la fuente, conservar un snapshot reproducible, entrenar y congelar un modelo con evaluación temporal, puntuar transacciones online o por lotes y observar cambios en las distribuciones.",
          "El proyecto usa PaySim, un simulador de transacciones financieras. Se han ejercitado localmente la inferencia, los lotes, el monitoreo y la persistencia en PostgreSQL con datos sintéticos; también incluye Docker Compose, un scheduler local y validaciones en GitHub Actions.",
        ],
        problem: [
          "Un score de fraude solo es útil si se pueden rastrear sus entradas y el modelo, mantener el conjunto de prueba fuera de la selección y revisar después las salidas de inferencia. El proyecto hace explícitos esos pasos y separa la demostración de una operación financiera real.",
        ],
        solution: [
          "El pipeline valida PaySim por bloques, registra snapshots con hashes, crea variables sin etiquetas ni señales de política y separa los datos cronológicamente por paso de simulación. La selección de candidatos y el umbral se congelan antes de abrir el conjunto de prueba.",
          "Un contrato común de scoring alimenta el endpoint FastAPI y un flujo batch idempotente con CSV. Las predicciones verificadas se pueden escribir de forma transaccional en PostgreSQL, mientras que las revisiones programadas comparan datos y scores entrantes con una referencia de entrenamiento.",
        ],
        architecture: [
          { title: "Fuente y contratos de datos", description: "Un CSV de PaySim se valida por bloques con contratos de Pandera y perfilado. Un snapshot reproducible y manifiestos SHA-256 conservan la fuente utilizada por la ejecución." },
          { title: "Variables y divisiones temporales", description: "Las variables transaccionales se separan de etiquetas y señales de política; luego se dividen por paso de simulación en entrenamiento (1–520), validación (521–631) y prueba reservada (632–743)." },
          { title: "Selección del modelo y artefactos congelados", description: "Los experimentos se eligen con métricas de validación. El modelo HistGradientBoosting seleccionado usa la variante de variables `without_step`; los artefactos del modelo permanecen locales y no se publican en Git." },
          { title: "Inferencia online y batch", description: "FastAPI expone `POST /v1/score`. El scoring batch lee filas CSV con `record_id,type,amount`, usa identificadores estables y hashes, y permite reintentos idempotentes." },
          { title: "Prediction Store", description: "Un esquema versionado de PostgreSQL guarda predicciones verificadas con escrituras transaccionales e integridad referencial. El repositorio limita este flujo de integración a demostraciones y bases de prueba." },
          { title: "Monitoreo y operación", description: "Un scheduler local revisa entradas sintéticas cada hora y ejecuta monitoreo diario. PSI de montos y scores, distancia categórica y tasa de alertas se comparan con una referencia de entrenamiento; los lotes menores de 1.000 filas se marcan como insuficientes." },
        ],
        methodology: [
          { title: "Cobertura del dataset", description: "El snapshot PaySim contiene 6.362.620 transacciones simuladas. La división temporal asigna 6.082.007 filas a entrenamiento, 191.147 a validación y 89.466 al periodo de prueba reservado." },
          { title: "Selección con control de fuga", description: "Las variables y señales de política se mantienen separadas de las etiquetas; el modelo y el umbral se seleccionan solo con validación. La prueba reservada se evalúa una vez congelada la selección." },
          { title: "Elección de métricas", description: "Se reporta Average Precision para la clasificación altamente desbalanceada junto con precisión, recall y F1 al umbral elegido en validación." },
          { title: "Validaciones automatizadas", description: "El repositorio incluye pruebas unitarias y de integración con PostgreSQL, revisiones de Ruff, validación del lockfile y CI con GitHub Actions. Las pruebas de integración usan una base separada y descartable." },
        ],
        metrics: [
          { value: "6.362.620", label: "transacciones sintéticas PaySim" },
          { value: "0,3560", label: "Average Precision · prueba reservada", highlight: true },
          { value: "74,07%", label: "precisión · prueba reservada" },
          { value: "23,96%", label: "recall · prueba reservada" },
          { value: "36,21%", label: "F1 · prueba reservada" },
        ],
        resultsNote: "Son métricas históricas congeladas sobre datos sintéticos PaySim, no resultados operativos ni un pronóstico para una entidad financiera. El risk score no es una probabilidad calibrada.",
        insights: [
          "La partición de prueba contiene 89.466 transacciones de pasos posteriores de simulación y se mantiene fuera de la selección del modelo y del umbral.",
          "Con el umbral elegido en validación, la prueba obtiene 74,07% de precisión y 23,96% de recall; el modelo no detecta todas las transacciones fraudulentas.",
          "El dataset completo tiene 8.213 fraudes simulados (prevalencia aproximada de 0,129%) y la prevalencia varía entre segmentos temporales.",
        ],
        limitations: [
          "PaySim es sintético y no representa clientes, patrones de fraude ni operación de un banco.",
          "El bundle entrenado y el snapshot fuente son artefactos locales y no están en el repositorio público; una inferencia real requiere el bundle verificado que documenta el proyecto.",
          "No hay etiquetas operativas diferidas ni mediciones de producción. Las señales de drift no prueban por sí solas una caída del desempeño.",
          "La referencia de monitoreo es una muestra determinista in-sample de entrenamiento. PSI y las comparaciones relacionadas indican cambio de distribución, no impacto causal.",
          "El scheduler es local y funciona mientras su proceso y dependencias estén disponibles; no es un servicio cloud administrado.",
          "GitHub Actions valida código y pruebas; no despliega el servicio ni consume el bundle privado del modelo.",
        ],
        heroImage: {
          alt: "Risk desk local de FraudStream ML: estado de disponibilidad de FastAPI, selección congelada de HistGradientBoosting y métricas históricas de prueba PaySim para average precision, precisión y recall.",
          caption: "Captura auténtica del proyecto local. El estado de API es local y las métricas del modelo corresponden a un benchmark sintético congelado, no a resultados financieros en vivo.",
        },
      },
    },
  },
  {
    slug: "merquia",
    title: "Merquia",
    repositoryUrl: `${github}/Merqia`,
    featured: true,
    technologies: ["Next.js", "TypeScript", "FastAPI", "Python", "PostgreSQL", "Neon", "Vercel", "OpenAI API"],
    heroImage: { src: "/projects/merquia/dashboard.png", width: 3380, height: 1946, tone: "light" },
    copy: {
      en: {
        category: "Retail operations · Product engineering",
        description: "A modular point-of-sale and business analytics MVP for managing sales, inventory, purchasing, suppliers, prices, cash and reports.",
        status: "MVP with a synthetic supermarket demo scenario",
        notice: "The project repository documents a single supermarket demonstration backed by synthetic data. Its figures are not results from a live merchant.",
        overview: [
          "Merquia brings day-to-day retail operations into one product surface: point-of-sale sales, product and price management, stock, purchases and suppliers, cash control, reports and a commercial AI assistant. Its modules are aimed at adapting the workflow to different small businesses.",
          "The current repository validates one supermarket scenario with synthetic demonstration data. It keeps the original historical database and its backups separate from the public demo environment.",
        ],
        problem: [
          "Small merchants often manage selling, stock, purchasing, cash and reporting across disconnected tools. Merquia explores a single operational workflow where transactions update the product’s business view and the reporting layer can answer practical questions from the same demonstration scenario.",
        ],
        solution: [
          "The interface groups sales and point-of-sale workflows with inventory, purchases, suppliers, price management, cash and reports. The captured product also exposes a read-only AI conversation area for commercial questions based on demonstration aggregates.",
          "The product is structured as a reusable commerce MVP rather than a bespoke interface for one named shop. The present validated scenario is still a single supermarket, so onboarding other commerce types requires configuration and validation in their own workflows.",
        ],
        architecture: [
          { title: "Frontend", description: "A Next.js and TypeScript application presents the sales, inventory, purchasing, supplier, cash, reporting and AI surfaces. The repository documents a public frontend deployment configuration on Vercel." },
          { title: "Backend API", description: "A FastAPI service provides the application backend. The documented deployment keeps it private behind Vercel Services rather than exposing direct browser access to the backend." },
          { title: "Data layer", description: "PostgreSQL is used through Neon for the isolated demo environment. The README documents encrypted PostgreSQL connections with `NullPool`, session state in Neon, and separation from the original historical database and backups." },
          { title: "AI insight flow", description: "The assistant is constrained to read-only tools and synthetic aggregates. The repository includes an evaluation script for ten allowed questions with a cost limit; it does not grant the model direct transactional write access." },
        ],
        methodology: [
          { title: "Demonstration scenario", description: "The documented scenario contains 7,676 products with barcodes and 60 consecutive days of simulated commercial activity, from October 12 to December 10, 2026." },
          { title: "Commercial reporting checks", description: "A daily report validation script reconciles 60 reports, while a separate contract check verifies the commercial calculation logic." },
          { title: "AI question checks", description: "A local evaluation script runs ten authorized business questions with a cost bound. A separate desktop and mobile UI script checks the MVP without creating transactions." },
          { title: "Isolation before release", description: "The README requires loading a clean demo scenario and configuring deployment secrets before publication; credentials and the original database remain outside the exported demo data." },
        ],
        metrics: [
          { value: "7,676", label: "products in the demo catalog" },
          { value: "6,495", label: "tickets across 60 demo days" },
          { value: "COP 147.48M", label: "net sales in the demo scenario" },
          { value: "COP 36.46M", label: "gross profit in the demo scenario" },
        ],
        resultsNote: "All figures come from the repository’s simulated supermarket scenario. They are demo indicators, not observed revenue, verified stock or outcomes at a real business.",
        insights: [
          "The README records COP 147,726,066 gross sales, COP 147,481,966 net sales and COP 36,459,863 gross profit for the scenario.",
          "Across the 60 documented cash closings, the reported difference is zero. The starting inventory is an assumption, so inventory capital and coverage are demonstration indicators, not evidence of physical stock.",
          "The captured AI area labels its data as demonstration data and its tools as read-only; the README also limits its evaluation to a set of authorized questions.",
        ],
        limitations: [
          "The public repository’s validated scenario covers one supermarket, not a live multi-merchant rollout. Adapting the product to another type of commerce needs its own configuration and verification.",
          "Sales, inventory, cash and AI examples use synthetic demonstration data. They do not describe the original merchant’s actual performance or stock.",
          "The README distinguishes the public demo database from the original historical database and its backups; production access and secrets require explicit deployment configuration.",
          "The AI evaluation is bounded to ten authorized questions and aggregated demo data. It does not establish reliable answers for every merchant question or write transactions.",
        ],
        heroImage: {
          alt: "Merquia point-of-sale interface with navigation for sales, inventory, purchases, suppliers, cash and reports, plus a commercial AI conversation identified as demonstration data.",
          caption: "Authentic product capture. The visible AI response and commercial figures are explicitly labeled as synthetic demonstration data.",
        },
      },
      es: {
        category: "Operación comercial · Ingeniería de producto",
        description: "MVP modular de punto de venta y analítica comercial para gestionar ventas, inventario, compras, proveedores, precios, caja e informes.",
        status: "MVP con escenario de demostración de supermercado",
        notice: "El repositorio documenta un único escenario de demostración de supermercado con datos sintéticos. Sus cifras no son resultados de un comercio en operación.",
        overview: [
          "Merquia reúne operaciones cotidianas de comercio en una misma experiencia: ventas en punto de venta, gestión de productos y precios, inventario, compras y proveedores, control de caja, informes y un asistente de IA comercial. Sus módulos buscan adaptar el flujo de trabajo a distintos comercios pequeños.",
          "El repositorio actual valida un escenario de supermercado con datos sintéticos de demostración. La base histórica original y sus respaldos se mantienen separados del entorno de demo público.",
        ],
        problem: [
          "Los comercios pequeños suelen manejar ventas, existencias, compras, caja e informes en herramientas desconectadas. Merquia explora un flujo operativo único donde las transacciones actualizan la vista comercial del producto y la capa de informes puede responder preguntas prácticas sobre el mismo escenario de demostración.",
        ],
        solution: [
          "La interfaz agrupa ventas y punto de venta con inventario, compras, proveedores, gestión de precios, caja e informes. La captura del producto también muestra un espacio de conversación con IA de solo lectura para preguntas comerciales basadas en agregados de demostración.",
          "El producto se estructura como un MVP de comercio reutilizable, en lugar de una interfaz hecha para un único establecimiento identificado. El escenario validado actualmente sigue siendo un solo supermercado; adaptar otros tipos de comercio requiere configuración y validación en sus propios flujos.",
        ],
        architecture: [
          { title: "Frontend", description: "Una aplicación con Next.js y TypeScript presenta las áreas de ventas, inventario, compras, proveedores, caja, informes e IA. El repositorio documenta una configuración de frontend público en Vercel." },
          { title: "API backend", description: "Un servicio FastAPI funciona como backend de la aplicación. El despliegue documentado lo mantiene privado detrás de Vercel Services, en lugar de exponer el backend directamente al navegador." },
          { title: "Capa de datos", description: "PostgreSQL se usa mediante Neon para el entorno aislado de demostración. El README documenta conexiones PostgreSQL cifradas con `NullPool`, estado de sesión en Neon y separación de la base histórica original y sus respaldos." },
          { title: "Flujo de consultas con IA", description: "El asistente está limitado a herramientas de solo lectura y agregados sintéticos. El repositorio incluye una evaluación de diez preguntas autorizadas con límite de costo; el modelo no recibe acceso directo para escribir transacciones." },
        ],
        methodology: [
          { title: "Escenario de demostración", description: "El escenario documentado contiene 7.676 productos con códigos de barras y 60 días consecutivos de actividad comercial simulada, del 12 de octubre al 10 de diciembre de 2026." },
          { title: "Validaciones de informes comerciales", description: "Un script de validación de informes diarios concilia 60 informes y una comprobación separada del contrato verifica la lógica de cálculo comercial." },
          { title: "Comprobación de preguntas de IA", description: "Un script local evalúa diez preguntas de negocio autorizadas con un límite de costo. Otro script de interfaz revisa el MVP en escritorio y móvil sin crear transacciones." },
          { title: "Aislamiento previo a publicación", description: "El README exige cargar un escenario de demo limpio y configurar secretos de despliegue antes de publicar; las credenciales y la base original no forman parte de los datos exportados de demostración." },
        ],
        metrics: [
          { value: "7.676", label: "productos del catálogo demo" },
          { value: "6.495", label: "tickets en 60 días de demo" },
          { value: "COP 147,48 M", label: "ventas netas del escenario demo" },
          { value: "COP 36,46 M", label: "utilidad bruta del escenario demo" },
        ],
        resultsNote: "Todas las cifras provienen del escenario simulado de supermercado documentado en el repositorio. Son indicadores de demostración, no ingresos observados, existencias verificadas ni resultados de un negocio real.",
        insights: [
          "El README registra COP 147.726.066 en ventas brutas, COP 147.481.966 en ventas netas y COP 36.459.863 de utilidad bruta para el escenario.",
          "En los 60 cierres de caja documentados, la diferencia reportada es cero. El inventario inicial es un supuesto; por eso el capital y la cobertura de inventario son indicadores de demostración, no prueba de existencias físicas.",
          "La sección de IA de la captura identifica sus datos como demostración y sus herramientas como de solo lectura; el README también limita su evaluación a un conjunto de preguntas autorizadas.",
        ],
        limitations: [
          "El escenario validado en el repositorio público cubre un supermercado, no un despliegue real para varios comercios. Adaptarlo a otro tipo de comercio requiere configuración y verificación propias.",
          "Los ejemplos de ventas, inventario, caja e IA usan datos sintéticos de demostración. No describen el desempeño real ni las existencias del comercio original.",
          "El README separa la base pública de demostración de la base histórica original y sus respaldos; el acceso de producción y los secretos requieren configuración explícita de despliegue.",
          "La evaluación de IA se limita a diez preguntas autorizadas y agregados demo. No demuestra respuestas confiables para cualquier consulta comercial ni escribe transacciones.",
        ],
        heroImage: {
          alt: "Interfaz de punto de venta de Merquia con navegación de ventas, inventario, compras, proveedores, caja e informes, además de una conversación de IA comercial identificada como datos de demostración.",
          caption: "Captura auténtica del producto. La respuesta visible de IA y las cifras comerciales están identificadas como datos sintéticos de demostración.",
        },
      },
    },
  },
];

type SectionKey = keyof ProjectCopy;
const optionalSections: SectionKey[] = [
  "status", "notice", "period", "overview", "problem", "solution", "methodology", "architecture",
  "metrics", "resultsNote", "resultsTitle", "comparison", "insights", "limitations", "heroImage", "gallery",
];

/** Build-time guard: a section must exist in every locale or in none, with matching list lengths. */
function assertCopyParity(project: ProjectSource) {
  const [first, ...rest] = locales;
  for (const key of optionalSections) {
    const reference = project.copy[first][key];
    for (const locale of rest) {
      const other = project.copy[locale][key];
      const mismatch =
        (reference === undefined) !== (other === undefined) ||
        (Array.isArray(reference) && Array.isArray(other) && reference.length !== other.length);
      if (mismatch) throw new Error(`Project "${project.slug}": "${key}" differs between ${first} and ${locale}.`);
    }
  }
  if (Boolean(project.heroImage) !== Boolean(project.copy[first].heroImage) || (project.gallery?.length ?? 0) !== (project.copy[first].gallery?.length ?? 0)) {
    throw new Error(`Project "${project.slug}": image files and image text don't match.`);
  }
}
sources.forEach(assertCopyParity);

function resolve(source: ProjectSource, locale: Locale): Project {
  const { copy, heroImage, gallery, ...shared } = source;
  const { heroImage: heroText, gallery: galleryText, ...text } = copy[locale];
  return {
    ...shared,
    ...text,
    heroImage: heroImage && heroText ? { ...heroImage, ...heroText } : undefined,
    gallery: gallery?.map((file, index) => ({ ...file, ...galleryText![index] })),
  };
}

export const projectSlugs = sources.map((source) => source.slug);

export function getProjects(locale: Locale) {
  return sources.map((source) => resolve(source, locale));
}

export function getFeaturedProject(locale: Locale) {
  return getProjects(locale).find((project) => project.featured);
}

export function getMoreProjects(locale: Locale) {
  return getProjects(locale).filter((project) => !project.featured);
}

export function getProject(slug: string, locale: Locale) {
  const source = sources.find((project) => project.slug === slug);
  return source ? resolve(source, locale) : undefined;
}

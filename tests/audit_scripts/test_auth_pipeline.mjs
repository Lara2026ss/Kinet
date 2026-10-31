async function testAuth() {
  const base = "http://localhost:3000";
  console.log("1. Probando Login Admin...");
  const loginRes = await fetch(`${base}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: "admin@alvryx.dev", password: "NexoraArchitect2026!" })
  });
  const loginData = await loginRes.json();
  const cookie = loginRes.headers.get("set-cookie");
  console.log("Login Admin Status:", loginRes.status, "OK:", loginData.ok, "Role:", loginData.user?.role);

  console.log("2. Probando /api/auth/me con cookie...");
  const meRes = await fetch(`${base}/api/auth/me`, {
    headers: { "cookie": cookie }
  });
  const meData = await meRes.json();
  console.log("/api/auth/me Status:", meRes.status, "User:", meData.user?.email);

  console.log("3. Probando /api/admin/metrics con Admin cookie...");
  const adminRes = await fetch(`${base}/api/admin/metrics`, {
    headers: { "cookie": cookie }
  });
  const adminData = await adminRes.json();
  console.log("Admin Metrics Status:", adminRes.status, "Cluster Node:", adminData.metrics?.clusterNode);

  console.log("4. Probando Login Developer...");
  const devLoginRes = await fetch(`${base}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: "developer@nexora.io", password: "DeveloperAccess2026!" })
  });
  const devCookie = devLoginRes.headers.get("set-cookie");

  console.log("5. Probando /api/admin/metrics con Developer cookie (debe dar 403)...");
  const devAdminRes = await fetch(`${base}/api/admin/metrics`, {
    headers: { "cookie": devCookie }
  });
  console.log("Dev Admin Access Status:", devAdminRes.status, "(Esperado: 403)");

  if (loginRes.status === 200 && meRes.status === 200 && adminRes.status === 200 && devAdminRes.status === 403) {
    console.log("--> TODAS LAS PRUEBAS DE AUTENTICACION Y ROLES PASARON CON EXITO.");
  } else {
    process.exit(1);
  }
}
testAuth();

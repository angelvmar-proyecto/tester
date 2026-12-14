import { validateLicense } from './validator.js';

const APP_NAME = "AsistenteVentas"; // CAMBIAR POR EL NOMBRE EXACTO
const TRIAL_DAYS = 7;

const LICENSE_KEY = 'app_license_jwt';
const FIRST_RUN_KEY = 'app_first_run';
const DEVICE_ID_KEY = 'app_device_id';

// Generar un ID único para este dispositivo si no existe
function getDeviceId() {
  let id = localStorage.getItem(DEVICE_ID_KEY);
  if (!id) {
    // Genera algo como: DEV-169999999-1234
    id = 'DEV-' + Date.now() + '-' + Math.floor(Math.random() * 10000);
    localStorage.setItem(DEVICE_ID_KEY, id);
  }
  return id;
}

export async function checkLicenseStatus() {
  const now = Date.now();
  const deviceId = getDeviceId();
  
  // 1. Manejo del Trial
  let firstRun = localStorage.getItem(FIRST_RUN_KEY);
  if (!firstRun) {
    firstRun = now;
    localStorage.setItem(FIRST_RUN_KEY, firstRun);
  }
  
  const daysPassed = (now - firstRun) / (1000 * 60 * 60 * 24);
  const trialActive = daysPassed <= TRIAL_DAYS;
  const trialDaysLeft = Math.max(0, Math.ceil(TRIAL_DAYS - daysPassed));

  // 2. Revisar licencia existente
  const savedLicense = localStorage.getItem(LICENSE_KEY);
  if (savedLicense) {
    const result = await validateLicense(savedLicense, APP_NAME);
    if (result.valid) {
      return { status: 'LICENSED', user: result.user, expires: result.expires };
    } else {
      localStorage.removeItem(LICENSE_KEY); 
    }
  }

  // 3. Resultados
  if (trialActive) {
    return { status: 'TRIAL', daysLeft: trialDaysLeft, deviceId };
  }

  // 4. Bloqueado (necesita licencia)
  return { status: 'EXPIRED', deviceId };
}

export async function activateLicense(jwt) {
  if (!jwt || jwt.trim() === '') return { success: false, message: 'Ingresa un código.' };
  const result = await validateLicense(jwt.trim(), APP_NAME);
  
  if (result.valid) {
    localStorage.setItem(LICENSE_KEY, jwt.trim());
    return { success: true, message: '¡Licencia activada!' };
  } else {
    return { success: false, message: result.reason };
  }
}

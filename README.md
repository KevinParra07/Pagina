# Mi Espacio Compartido - Aplicación de Pareja

Esta es una aplicación web especial para parejas que desean mantener un espacio compartido para mensajes, recuerdos, planes y películas/series.

## Características

- Mensajes en tiempo real entre pareja
- Almacenamiento de recuerdos (imágenes y videos)
- Lista de planes pendientes
- Lista de películas y series para ver
- Interfaz bonita con flores animadas

## Requisitos

- Cuenta de Google/Firebase
- Conocimientos básicos de desarrollo web

## Configuración de Firebase

Para que la aplicación funcione con Firebase y permita la comunicación en tiempo real entre dispositivos:

1. Ve a [Firebase Console](https://console.firebase.google.com/)
2. Crea un nuevo proyecto
3. Habilita la "Realtime Database"
4. En la consola de tu proyecto Firebase, ve a "Project Settings" > "General"
5. Baja hasta la sección "Your apps" y registra una aplicación web
6. Copia la configuración que se genera
7. Abre `script.js` y reemplaza los valores en el objeto `firebaseConfig`:

```javascript
const firebaseConfig = {
    apiKey: "TU_API_KEY_AQUI",
    authDomain: "TU_PROYECTO.firebaseapp.com",
    databaseURL: "https://TU_PROYECTO-default-rtdb.firebaseio.com/",
    projectId: "TU_PROYECTO_ID",
    storageBucket: "TU_PROYECTO.appspot.com",
    messagingSenderId: "TU_SENDER_ID",
    appId: "TU_APP_ID"
};
```

## Configuración Completa

Después de ingresar tus credenciales de Firebase en `script.js`, asegúrate de:

1. Haber reemplazado todos los valores de ejemplo en el objeto `firebaseConfig`
2. Tener habilitada la "Realtime Database" en tu consola de Firebase
3. Configurar reglas de seguridad adecuadas (opcional pero recomendado)

## Uso

1. Abre `index.html` en tu navegador
2. Inicia sesión con uno de los usuarios predeterminados:
   - Usuario 1: Natalia Bejarano
   - Usuario 2: Kevin Parra
3. Contraseña predeterminada: `010718`
4. Comienza a enviar mensajes, subir recuerdos, crear planes y agregar películas

## Usuarios Disponibles

- `usuario1`: Natalia Bejarano ("Mi esposa hermosa❤️‍🩹")
- `usuario2`: Kevin Parra ("Mi esposo hermoso❤️‍🩹")

## Seguridad

La autenticación actual es muy básica. Para uso en producción, considera implementar un sistema de autenticación más robusto.

## Notas Importantes

- La base de datos de Firebase es compartida entre todos los usuarios, por lo que ambos pueden ver los mismos datos en tiempo real
- Los datos se almacenan en formato no estructurado, por lo que cualquier usuario registrado puede ver todo el contenido
- Para mayor privacidad, considera implementar reglas de seguridad en Firebase
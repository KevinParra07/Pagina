# Guía de Verificación y Solución de Problemas

## Verificación de Conexión a Firebase

1. **Verifica tus credenciales de Firebase**:
   - Abre `script.js` y asegúrate de que hayas reemplazado todos los valores en `firebaseConfig` con tus credenciales reales de Firebase
   - Asegúrate de que no haya espacios ni caracteres extra en las credenciales

2. **Prueba la conexión**:
   - Abre `test_firebase.html` en tu navegador para verificar que la conexión a Firebase funcione
   - Si la prueba falla, revisa que hayas copiado correctamente las credenciales desde Firebase Console

3. **Verifica la Realtime Database**:
   - En Firebase Console, ve a "Realtime Database"
   - Asegúrate de que la base de datos esté creada y activa
   - Verifica que las reglas de seguridad estén configuradas para permitir lectura/escritura (al menos temporalmente para pruebas)

## Solución de Problemas Comunes

### Problema: No se sincronizan los mensajes entre dispositivos
- Asegúrate de que ambos usuarios estén usando la misma URL para acceder a la aplicación
- Verifica que ambos usuarios estén conectados a Internet
- Comprueba que la base de datos de Firebase esté correctamente configurada

### Problema: Los datos no se guardan en Firebase
- Revisa que hayas reemplazado las credenciales de ejemplo con tus credenciales reales
- Asegúrate de que la Realtime Database esté habilitada en tu proyecto Firebase
- Verifica que las reglas de seguridad no estén bloqueando la escritura

### Problema: La aplicación no carga o da errores
- Abre la consola del navegador (F12) y revisa si hay errores
- Asegúrate de que todos los archivos estén en el mismo directorio
- Verifica que estés accediendo a la aplicación a través de un servidor web (no directamente desde el archivo local)

## Reglas de Seguridad de Firebase (Opcional pero Recomendado)

Para mayor seguridad, puedes configurar reglas personalizadas en tu Realtime Database:

```
{
  "rules": {
    ".read": "auth != null",
    ".write": "auth != null",
    "messages": {
      ".read": "auth != null",
      ".write": "auth != null"
    },
    "recuerdos": {
      ".read": "auth != null",
      ".write": "auth != null"
    },
    "plans": {
      ".read": "auth != null",
      ".write": "auth != null"
    },
    "peliculas": {
      ".read": "auth != null",
      ".write": "auth != null"
    }
  }
}
```

## Despliegue de la Aplicación

Para que tú y tu pareja puedan acceder a la aplicación desde diferentes dispositivos:

1. **GitHub Pages** (gratis):
   - Sube tus archivos a un repositorio de GitHub
   - Habilita GitHub Pages en la configuración del repositorio

2. **Netlify** (gratis):
   - Sube tu carpeta como archivo ZIP a Netlify
   - O conecta tu repositorio de GitHub

3. **Vercel** (gratis):
   - Sube tu proyecto a Vercel para un despliegue rápido

## Notas Importantes

- La aplicación está diseñada para que tú y tu pareja puedan compartir un espacio especial
- Todos los datos se sincronizan en tiempo real entre dispositivos
- La contraseña predeterminada es `010718` - considera cambiarla para mayor seguridad
- Los datos se almacenan en tu base de datos de Firebase, no en el dispositivo

## Soporte

Si tienes problemas, revisa la consola del navegador (F12) para ver mensajes de error detallados.
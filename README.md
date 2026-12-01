# Mi Dinero

Aplicación para controlar el dinero que vas a recibir, el que debes, lo que gastas y lo que ahorras. Funciona en Android y en computadora, también sin internet.

## Instalar

Abre <https://manuelrodriguez176.github.io/mi-dinero/> y:

- **Android (Chrome):** pulsa **Instalar app**, o el menú ⋮ → **Instalar aplicación** / **Agregar a pantalla principal**.
- **Computadora (Chrome o Edge):** pulsa **Instalar app**, o el icono de instalar en la barra de direcciones.

## Tus datos

Los datos se guardan solo en el dispositivo donde los escribes. No se suben a GitHub ni a ningún servidor.

El celular y la computadora **no se sincronizan solos**. Para pasar los datos:

1. En el primer equipo, pulsa **Guardar copia**.
2. Envía el archivo `.json` al otro equipo.
3. En el otro equipo, pulsa **Restaurar copia**. Reemplaza lo que haya allí.

Si borras los datos del navegador se borran también los de la app, así que guarda copias de vez en cuando. No subas esas copias a este repositorio.

## Probar en tu computadora

```powershell
python -m http.server 8765 --bind 127.0.0.1
```

Después abre <http://localhost:8765>.

## Archivos

| Archivo | Contenido |
|---|---|
| `index.html` | La aplicación completa |
| `manifest.webmanifest` | Nombre e iconos para instalarla |
| `sw.js` | Funcionamiento sin internet |
| `icons/` | Iconos |

# 🎮 Racionales Game

Juego educativo interactivo para aprender **números racionales** y **ecuaciones de primer grado** de forma divertida.

## ✨ Características

- 🎯 **10 niveles progresivos** con ecuaciones de dificultad creciente
- 👥 **5 avatares únicos** para personalizar tu experiencia
- 💖 **Sistema de vidas** que añade emoción al aprendizaje
- 💡 **Pistas integradas** para ayudar cuando te atasques
- 🏆 **Sistema de puntuación** para motivar el progreso
- 📱 **PWA completa** - funciona offline y se puede instalar
- 🎨 **Interfaz moderna** con Tailwind CSS y gradientes

## 🚀 Despliegue rápido en GitHub Pages

### Opción 1: Subir carpeta dist (Recomendado)
```bash
# Generar el proyecto
chmod +x build_repo_mejorado.sh
./build_repo_mejorado.sh
cd racionales-game

# Instalar y construir
npm install
npm run build

# Subir a GitHub
git init
git add .
git commit -m "🎮 Racionales Game - Juego educativo completo"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/racionales-game.git
git push -u origin main
```

**Configurar GitHub Pages:**
1. Ve a **Settings** → **Pages**
2. Source: **Deploy from a branch**
3. Branch: **main**
4. Folder: **/dist**

### Opción 2: GitHub Actions (Automático)
Si prefieres que GitHub construya automáticamente:
1. Sube el código fuente (sin dist)
2. Configura GitHub Pages con **GitHub Actions**
3. El deploy será automático en cada push

## 👨‍💻 Desarrollo local

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo
npm run dev

# Construir para producción
npm run build

# Vista previa del build
npm run preview
```

## 🎲 Cómo jugar

1. **Selecciona tu avatar** favorito
2. **Resuelve ecuaciones** paso a paso
3. **Usa las pistas** si necesitas ayuda
4. **Cuida tus vidas** - tienes 3 oportunidades
5. **Derrota al monstruo** completando todos los niveles

## 🛠️ Tecnologías

- ⚛️ React 18
- ⚡ Vite 5
- 🎨 Tailwind CSS 3
- 📱 PWA (Service Worker + Manifest)
- 🎯 Lucide React (iconos)

## 📚 Conceptos matemáticos

El juego cubre:
- Resolución de ecuaciones lineales
- Operaciones con fracciones
- Números racionales
- Propiedades de igualdad
- Despeje de variables

## 🔧 Personalización

Puedes modificar fácilmente:
- **Problemas**: Edita `src/data/problems.json`
- **Avatares**: Modifica `src/components/AvatarSelect.jsx`
- **Estilos**: Personaliza `tailwind.config.js`
- **Niveles**: Añade más problemas al JSON

## 📄 Licencia

MIT License - Siéntete libre de usar y modificar para tus propios proyectos educativos.

---

**¡Hecho con ❤️ para hacer las matemáticas más divertidas!**

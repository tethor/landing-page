#!/bin/bash

# GitHub Repository Setup Script
# Este script ayuda a configurar el repositorio local con GitHub

echo "🚀 GitHub Repository Setup Script"
echo "================================="

# Verificar que estamos en un repositorio Git
if ! git rev-parse --git-dir > /dev/null 2>&1; then
    echo "❌ Error: No se detectó un repositorio Git en este directorio"
    echo "Ejecuta: git init"
    exit 1
fi

# Solicitar URL del repositorio GitHub
echo "📝 Ingresa la URL completa del repositorio GitHub:"
echo "   Formato: https://github.com/usuario/repositorio.git"
read -p "URL: " repo_url

if [ -z "$repo_url" ]; then
    echo "❌ Error: La URL es requerida"
    exit 1
fi

# Configurar remote origin si no existe
echo "🔗 Configurando remote origin..."
if git remote | grep -q "origin"; then
    echo "   Remote origin ya existe. Actualizando URL..."
    git remote set-url origin "$repo_url"
else
    echo "   Agregando remote origin..."
    git remote add origin "$repo_url"
fi

# Cambiar a rama main si estamos en master
current_branch=$(git branch --show-current)
if [ "$current_branch" = "master" ]; then
    echo "🌿 Cambiando de rama master a main..."
    git branch -M main
fi

# Mostrar información del repositorio
echo ""
echo "✅ Configuración completada!"
echo "📊 Estado actual:"
git status --porcelain

echo ""
echo "📋 Próximos pasos:"
echo "1. Verificar que el repositorio existe en GitHub"
echo "2. Push el código a GitHub:"
echo "   git push -u origin main"
echo ""
echo "🔄 Para futuros commits:"
echo "   git add ."
echo "   git commit -m 'tu mensaje'"
echo "   git push"
echo ""
echo "🌐 URL del repositorio: $repo_url"
#!/usr/bin/env sh
# Compila o projeto e sobe a Calculadora Vetorial em http://localhost:8080
set -e
cd "$(dirname "$0")"
javac -encoding UTF-8 -d bin $(find src -name "*.java")
java -cp bin api.ServidorApp

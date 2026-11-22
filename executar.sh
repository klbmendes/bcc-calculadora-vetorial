#!/usr/bin/env sh
# Compila o projeto e sobe a Calculadora Vetorial em http://127.0.0.1:8080 (host e porta em config/app.properties)
set -e
cd "$(dirname "$0")"
javac -encoding UTF-8 -d bin $(find src -name "*.java")
java -cp bin api.ServidorApp

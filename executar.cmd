@echo off
rem Compila o projeto e sobe a Calculadora Vetorial em http://localhost:8080
cd /d "%~dp0"
dir /s /b src\*.java > "%TEMP%\fontes-calculadora.txt"
javac -encoding UTF-8 -d bin @"%TEMP%\fontes-calculadora.txt" || exit /b 1
java -cp bin api.ServidorApp

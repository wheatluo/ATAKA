@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo ============================================================
echo   ATAKA RACING x MUTAKIN 前后端服务器启动中...
echo   官网前台: http://localhost:8080/
echo   管理后台: http://localhost:8080/admin.html
echo   默认账号: admin   默认密码: ataka2026
echo ============================================================
start "" "http://localhost:8080/"
start "" "http://localhost:8080/admin.html"
python server.py 8080
pause

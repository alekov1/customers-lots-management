# 🏢 Customer Lots Management System

[![Java](https://img.shields.io/badge/Java-21-orange.svg)](https://java.com)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-4.0.1-green.svg)](https://spring.io/projects/spring-boot)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-18.1-blue.svg)](https://www.postgresql.org/)

Система управления заказчиками и лотами с веб-интерфейсом.

## ✨ Особенности

- **Управление заказчиками**: CRUD операции для заказчиков
- **Управление лотами**: Создание и управление лотами заказчиков
- **REST API**: Полноценный RESTful API с документацией Swagger
- **Валидация**: Полная валидация данных на стороне сервера
- **Логирование**: Детальное логирование операций

## 🏗️ Архитектура

### Backend
- **Фреймворк**: Spring Boot 3.1
- **База данных**: PostgreSQL 15
- **ORM**: jOOQ для работы с БД
- **API**: RESTful с Swagger документацией

### Frontend
- **Фреймворк**: React

## 🚀 Быстрый старт

### Предварительные требования
- Java 21+
- Node.js 24+
- PostgreSQL 18+
- Maven
- Git

### Установка

1. **Клонируйте репозиторий**
```bash
git clone https://github.com/alekov1/customer-lots-management.git
cd customer-lots-management
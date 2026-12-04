# NOVA Backend - IntelliJ IDEA Community Edition

This package contains ten separate Maven Spring Boot projects. Each service has its own `pom.xml`, Java main class, and `application.yml`.

## Open in IntelliJ
Open the `backend` folder in IntelliJ. For each service, open its folder containing `pom.xml`; when prompted, choose **Load Maven Project**. Set Project SDK to JDK 25. IntelliJ's Maven tool window can run `Lifecycle > package`, or use its Maven goal runner with `spring-boot:run`.

## Start order
1. `eureka-server` on 8761
2. Other services on 8080-8088

The Eureka dashboard is http://localhost:8761. Actuator health checks are available at `/actuator/health` for each service.

## Important scope
This is a runnable microservices foundation: service applications, ports, Eureka registration and health endpoints are included. Business features (JWT flows, product CRUD, cart/order workflows, payment integration), MySQL schemas/repositories, and real gateway routing are **not implemented yet**. They should be added and tested service-by-service. The API Gateway folder is currently a Spring Boot service placeholder, not yet a configured reverse proxy.

Dependencies download from Maven Central on the first Maven import, so an internet connection is required.

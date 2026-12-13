CardFlow - Automated Credit Card Origination System

This cleaned package retains the Spring Boot REST API files relevant to the supplied project brief.
The frontend, JWT authentication, login/register, dashboard, transaction, payment, and generated build files
were excluded because they are not required by the stated REST API problem.

Configure PostgreSQL using DB_URL, DB_USERNAME, and DB_PASSWORD environment variables.
Run from backend:
  ./mvnw spring-boot:run
On Windows:
  mvnw.cmd spring-boot:run

Swagger UI: http://localhost:8081/swagger-ui.html

Note: The existing test file is only a Spring context-load test. Service-layer JUnit/Mockito tests
required by the brief still need to be added and run.

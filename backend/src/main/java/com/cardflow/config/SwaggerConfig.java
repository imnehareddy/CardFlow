
package com.cardflow.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;

@Configuration
public class SwaggerConfig {

    @Bean
    public OpenAPI cardFlowOpenAPI() {

        return new OpenAPI()
                .info(new Info()
                        .title("CardFlow API")
                        .description("Automated Credit Card Origination System")
                        .version("1.0"));
    }
}

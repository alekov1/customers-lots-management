package ru.alekov.customer_lots_management.ProjectManagementService.config;


import org.jooq.conf.RenderNameCase;
import org.springframework.boot.jooq.autoconfigure.DefaultConfigurationCustomizer;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class JooqConfig {

    @Bean
    public DefaultConfigurationCustomizer defaultConfigurationCustomizer() {
        return configuration -> {
            configuration.settings()
                    .withRenderNameCase(RenderNameCase.LOWER)
                    .withRenderFormatted(true);
        };
    }
}

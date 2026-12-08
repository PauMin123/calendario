FROM php:8.2-apache

# Instalar extensiones PDO y PDO MySQL para conectar con MySQL en Aiven
RUN docker-php-ext-install pdo pdo_mysql \
    && a2enmod headers rewrite

# Ajustar límites de subida y POST para fotos comprimidas de esferas
RUN { \
      echo "post_max_size = 20M"; \
      echo "upload_max_filesize = 16M"; \
      echo "memory_limit = 256M"; \
      echo "max_execution_time = 60"; \
      echo "display_errors = Off"; \
      echo "log_errors = On"; \
    } > /usr/local/etc/php/conf.d/pinguiarbol-uploads.ini

# Configurar Apache: permitir .htaccess, desactivar listado de directorios
# y bloquear acceso HTTP directo a archivos sensibles (.pem, config.php, schema.sql)
RUN { \
      echo "<Directory /var/www/html>"; \
      echo "    Options -Indexes +FollowSymLinks"; \
      echo "    AllowOverride All"; \
      echo "    Require all granted"; \
      echo "</Directory>"; \
      echo "<FilesMatch \"(^config\\.php$|\\.pem$|\\.sql$)\">"; \
      echo "    Require all denied"; \
      echo "</FilesMatch>"; \
    } > /etc/apache2/conf-available/pinguiarbol-security.conf \
    && a2enconf pinguiarbol-security

WORKDIR /var/www/html

# Copiar todo el proyecto al DocumentRoot de Apache
COPY . /var/www/html/

# Asignar propietario y permisos adecuados para Apache (www-data)
RUN chown -R www-data:www-data /var/www/html \
    && find /var/www/html -type d -exec chmod 755 {} \; \
    && find /var/www/html -type f -exec chmod 644 {} \;

ENV PORT=80
EXPOSE 80

# Adaptar Apache automáticamente al puerto dinámico de Render ($PORT)
CMD ["/bin/sh", "-c", "PORT_VAL=${PORT:-80}; sed -ri \"s/Listen 80/Listen ${PORT_VAL}/g\" /etc/apache2/ports.conf; sed -ri \"s/<VirtualHost \\*:80>/<VirtualHost *:${PORT_VAL}>/g\" /etc/apache2/sites-available/000-default.conf; exec apache2-foreground"]

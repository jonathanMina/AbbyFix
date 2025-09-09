<?php
ini_set('display_errors', 1);
error_reporting(E_ALL);

mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    try {
        $conexion = new mysqli('localhost', 'u987725270_jonathan', '083601652Piver', 'u987725270_abbyfixdb');
        $conexion->set_charset("utf8");

        $email = htmlspecialchars($_POST['correo']);
        $nombre = htmlspecialchars($_POST['nombre']);
        $telefono = htmlspecialchars($_POST['telefono']);
        $mensaje = htmlspecialchars($_POST['mensaje']);



        $sql = 'INSERT INTO contactos (correo, nombre, telefono, mensaje) VALUES (?, ?, ?, ?)';

        $stmt = $conexion->prepare($sql);
        $stmt->bind_param('ssss', $email,$nombre, $telefono, $mensaje);
        $stmt->execute();

        echo '¡Hemos recibido tu mensaje! Te responderemos lo antes posible.';
    } catch (mysqli_sql_exception $e) {
        if ($e->getCode() == 1062) {
            echo 'Este correo ya está registrado.';
        } else {
            echo 'Error al guardar: ' . $e->getMessage();
        }
    }
}

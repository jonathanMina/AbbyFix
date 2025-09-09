<?php
ini_set('display_errors', 1);
error_reporting(E_ALL);

mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    try {
        $conexion = new mysqli('localhost', 'u987725270_jonathan', '083601652Piver', 'u987725270_abbyfixdb');
        $conexion->set_charset("utf8");

        $correo = htmlspecialchars($_POST['correo']);
        $sql = 'INSERT INTO suscriptores (correo) VALUES (?)';
        $stmt = $conexion->prepare($sql);
        $stmt->bind_param('s', $correo);
        $stmt->execute();

        echo '¡Gracias por suscribirte!';
    } catch (mysqli_sql_exception $e) {
        if ($e->getCode() == 1062) {
            echo 'Este correo ya está registrado.';
        } else {
            echo 'Error al guardar: ' . $e->getMessage();
        }
    }
}
?>

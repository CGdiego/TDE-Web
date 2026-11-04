<?php

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");
header("Access-Control-Allow-Headers: *");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

$host = "localhost";
$banco = "jogos_gratis";
$user = "root";
$senha = "";

try {
    $pdo = new PDO("mysql:host=$host;dbname=$banco", $user, $senha);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    $sql = $pdo->query("SELECT * FROM jogos_gratis.jogos WHERE ativo = 1;");
    $dados = $sql->fetchAll(PDO::FETCH_ASSOC);
    
    echo json_encode($dados);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["erro" => "Falha ao listar jogos"]);
}

?>
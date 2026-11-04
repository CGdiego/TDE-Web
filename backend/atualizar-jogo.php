<?php

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");
header("Access-Control-Allow-Headers: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

$host = "localhost";
$banco = "jogos_gratis";
$user = "root";
$senha = "";

$body = json_decode(file_get_contents("php://input"), true);

try {
    $pdo = new PDO("mysql:host=$host;dbname=$banco", $user, $senha);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    $sql = $pdo->prepare("UPDATE jogos SET nome = ?, genero = ?, link = ?, imagem = ? WHERE id = ?;");
    $sql->execute([$body["nome"], $body["genero"], $body["link"], $body["imagem"], $body["id"]]);

    echo json_encode(["success" => "Jogo atualizado com sucesso"]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["erro" => "Falha ao atualizar o jogo"]);
}

?>
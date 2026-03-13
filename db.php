<?php
    $localhost = "localhost";
    $username = "root";
    $password = "";
    $db = "Tourism_user_db";

    $conn = mysqli_connect($localhost , $username , $password , $db);
    if(!$conn){
        die("Connection unsuccesfull");
    }
   
?>
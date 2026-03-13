<?php
    $localhost = "localhost";
    $username = "Tourist_user";
    $password = "oppo1prashant";
    $db = "db";

    $conn = mysqli_connect($localhost , $username , $password , $db);
    if(!$conn){
        die("Connection unsuccesfull");
    }
    echo("Connection successfull");
?>
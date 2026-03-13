<?php

  $localhost = "localhost";
    $username = "root";
    $password = "";
    $db = "tourism_user_db";

    $conn = mysqli_connect($localhost , $username , $password , $db);
    if(!$conn){
        die("Connection unsuccesfull");
    }

if(isset($_POST['submit'])){

$email = $_POST['email'];

$sql = "INSERT INTO newsletter(email)
VALUES('$email')";

mysqli_query($conn,$sql);

echo "Subscribed successfully";
header("location: http://localhost/web_development");
exit;

}

?>
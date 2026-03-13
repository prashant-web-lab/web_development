<?php

include 'db.php';

if(isset($_POST['submit'])){

$email = $_POST['email'];

$sql = "INSERT INTO newsletter(email)
VALUES('$email')";

mysqli_query($conn,$sql);

echo "Subscribed successfully";

}

?>
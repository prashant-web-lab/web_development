<?php

include '../web_development/db.php';

if(isset($_POST['submit'])){

$username = $_POST['username'];
$email = $_POST['email'];
$phone_number = $_POST['p_number'];
$message = $_POST['message'];

$sql = "INSERT INTO contact_messages(username,email,subject,message)
VALUES('$username','$email','$phone_number','$message')";

mysqli_query($conn,$sql);

echo "Message sent";

}

?>
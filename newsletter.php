<?php
$localhost = "localhost";
$username = "root";
$password = "";
$db = "tourism_user_db";

// Create connection
$conn = mysqli_connect($localhost, $username, $password, $db);
if(!$conn){
    die("Connection unsuccessful: " . mysqli_connect_error());
}
// Check if form is submitted
if(isset($_POST['submit'])){
    $email = $_POST['email'];

    $check = "SELECT * FROM newsletter WHERE email='$email'  LIMIT 1";
    $result = mysqli_query($conn, $check);

    if(mysqli_num_rows($result) > 0){
        echo "You have already submitted the form!";
    } else {
        $sql = "INSERT INTO newsletter ( email) 
                VALUES ('$email')";
        if(mysqli_query($conn, $sql)){
            echo "Message sent successfully!";
        } else {
            echo "Error: " . mysqli_error($conn);
        }
    }
    header("location: http://localhost/web_development/");
}

$conn->close();
?>
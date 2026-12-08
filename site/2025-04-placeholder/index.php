<?php $start_time = time(); ?>
<!DOCTYPE html>
<html lang="en">
<head>
	<meta charset="UTF-8">
	<meta name="viewport" content="width=device-width, initial-scale=1.0">
	<title>AIdeation</title>
	<style>
		body {
			margin: 0;
			padding: 0;
			height: 100vh;
			background: linear-gradient(270deg, #2a7a77, #4a90e2, #7b4397, #2a7a77);
			background-size: 800% 800%;
			animation: gradientShift 30s ease infinite;
			color: #fff;
			font-family: 'Inter', sans-serif, system-ui, sans-serif;
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
			text-align: center;
		}

		h1 {
			font-weight: 400;
			font-size: 2.8em;
			margin-bottom: 0.3em;
		}

		p {
			margin-top: 0;
			max-width: 600px;
			line-height: 1.6;
			font-size: 1.2em;
		}

		a {
			color: #ffffff;
			text-decoration: none;
			border-bottom: 1px solid #fff;
		}

		a:hover {
			border-bottom: 1px solid #ccc;
		}

		form {
			display: flex;
			flex-direction: column;
			width: 100%;
			max-width: 400px;
			margin-top: 2em;
		}

		input, textarea {
			margin: 0.5em 0;
			padding: 0.8em;
			border: 1px solid #ccc;
			border-radius: 4px;
			font-size: 1em;
		}

		button {
			margin-top: 1em;
			padding: 0.8em;
			border: none;
			border-radius: 4px;
			background-color: #ffffff;
			color: #2a7a77;
			font-size: 1em;
			cursor: pointer;
			font-weight: 600;
		}

		button:hover {
			background-color: #ddd;
		}

		@keyframes gradientShift {
			0% { background-position: 0% 50%; }
			50% { background-position: 100% 50%; }
			100% { background-position: 0% 50%; }
		}
	</style>
</head>
<body>
	<h1>AIdeation</h1>
	<p>We’re working on something that blends AI, systems thinking, and unapologetically weird ideas.</p>
	<p>Not ready yet. But if you’re curious, you’re in the right place.</p>
	<p>If you're interested in collaborating or acquiring the domain, please reach out!</p>

	<form method="POST" action="send.php">
		<input type="text" name="name" placeholder="Your Name" required>
		<input type="email" name="email" placeholder="Your Email" required>
		<textarea name="message" placeholder="Your Message" rows="6" required></textarea>
		<!-- Simple honeypot -->
		<input type="text" name="address" style="display:none">
		<!-- Timing trap -->
		<input type="hidden" name="start_time" value="<?php echo $start_time; ?>">
		<button type="submit">Send Message</button>
	</form>
</body>
</html>
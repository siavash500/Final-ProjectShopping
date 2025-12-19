<!DOCTYPE html>
<html>
<head>
    <title>Create Product</title>

    
   <style>
    /* تنظیمات کلی صفحه */
    body {
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
        margin: 0;
        height: 100vh;
        display: flex;
        justify-content: center;
        align-items: center;
        color: white;
        background: linear-gradient(-45deg, #1e3c72, #2a5298, #3a7bd5, #00d2ff); /* رنگ‌های آبی */
        background-size: 400% 400%;
        animation: gradientBG 15s ease infinite;
    }

    /* انیمیشن گرادیانت متحرک */
    @keyframes gradientBG {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
    }

    /* کانتینر */
    .continer {
        display: flex;
        justify-content: center;
        align-items: center;
        text-align: center;
        width: 100%;
    }

    /* فرم */
    form {
        display: flex;
        flex-direction: column;
        align-items: center;
        padding: 20px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        border-radius: 10px;
        width: 350px;
        background: rgba(255,255,255,0.1); /* کمی شفاف برای بکگراند */
        backdrop-filter: blur(10px); /* افکت زیبا روی گرادیانت */
    }

    form label {
        font-size: 1.1rem;
        margin-top: 10px;
        margin-bottom: 5px;
    }

    form input[type="text"],
    form input[type="number"],
    form input[type="file"] {
        width: 90%;
        padding: 8px 10px;
        margin-bottom: 15px;
        border-radius: 5px;
        border: 1px solid #ccc;
        outline: none;
        transition: 0.3s;
    }

    form input[type="text"]:focus,
    form input[type="number"]:focus,
    form input[type="file"]:focus {
        border-color: #00d2ff;
        box-shadow: 0 0 5px #00d2ff;
    }

    /* دکمه Submit */
    .inputlast {
        margin: 10px auto;
        border: 1px solid white;
        transition: 0.5s;
        background: white;
        color: black;
        border-radius: 5px;
        padding: 10px 15px;
        cursor: pointer;
        font-weight: bold;
        width: 50%;
    }

    .inputlast:hover {
        background: black;
        color: white;
        border-color: white;
    }

    /* پیام خطا و موفقیت */
    .error-message {
        color: #ff6b6b;
        border: 1px solid #ff6b6b;
        padding: 10px;
        border-radius: 5px;
        margin-bottom: 15px;
        text-align: left;
    }

    .success-message {
        color: #32cd32;
        padding: 10px;
        margin-bottom: 15px;
        border-radius: 5px;
        text-align: center;
    }
</style>


</head>
<body>
    <div class="continer" >

    

    @if(session('success'))
        <p style="color:green">{{ session('success') }}</p>
    @endif

    {{-- <form method="post" action="{{ route('st') }}" enctype="multipart/form-data"> --}}
        <form method="POST" action="{{ route('store') }}" enctype="multipart/form-data">
    @csrf

    @if ($errors->any())
        <div style="color: red; border: 1px solid red; padding: 10px; margin-bottom: 20px;">
            <ul>
                @foreach ($errors->all() as $error)
                    <li>{{ $error }}</li>
                @endforeach
            </ul>
        </div>
    @endif

    <label for="name">Name</label>
    <input type="text" name="name" value="{{ old('name') }}" required>
    @if ($errors->has('name'))
        <div style="color: red;">{{ $errors->first('name') }}</div>
    @endif
    <br><br>

    <label for="price">Price</label>
    <input type="number" name="price" value="{{ old('price') }}" required>
    @if ($errors->has('price'))
        <div style="color: red;">{{ $errors->first('price') }}</div>
    @endif
    <br><br>

    <label for="image">Image</label>
    <input class="inputlast" type="file" name="image" required>
    @if ($errors->has('image'))
        <div style="color: red;">{{ $errors->first('image') }}</div>
    @endif
    <br><br>

    <button type="submit">Upload</button>
</form>
    </div>

</body>
</html>

{{-- خیلی مهمه 

enctype="multipart/form-data"
خب این یعنی اینکه فایل هارو دسته بندی و درست ارسال بکن
برای فایل استفاده میشه و ما الان اینجا عکس داریم حالا برای این عکسمون از این استفاده میکنیم که به مرورگر بفهمونه و دسته بندی بکنه
--}}

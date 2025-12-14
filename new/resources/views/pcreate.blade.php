<!DOCTYPE html>
<html>
<head>
    <title>Create Product</title>
</head>
<body>
    <h1>Upload Product</h1>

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

    <label for="name">Name:</label>
    <input type="text" name="name" value="{{ old('name') }}" required>
    @if ($errors->has('name'))
        <div style="color: red;">{{ $errors->first('name') }}</div>
    @endif
    <br><br>

    <label for="price">Price:</label>
    <input type="number" name="price" value="{{ old('price') }}" required>
    @if ($errors->has('price'))
        <div style="color: red;">{{ $errors->first('price') }}</div>
    @endif
    <br><br>

    <label for="image">Image:</label>
    <input type="file" name="image" required>
    @if ($errors->has('image'))
        <div style="color: red;">{{ $errors->first('image') }}</div>
    @endif
    <br><br>

    <button type="submit">Upload</button>
</form>

</body>
</html>

{{-- خیلی مهمه 

enctype="multipart/form-data"
خب این یعنی اینکه فایل هارو دسته بندی و درست ارسال بکن
برای فایل استفاده میشه و ما الان اینجا عکس داریم حالا برای این عکسمون از این استفاده میکنیم که به مرورگر بفهمونه و دسته بندی بکنه
--}}

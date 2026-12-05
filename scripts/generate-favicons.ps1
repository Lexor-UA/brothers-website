Add-Type -AssemblyName System.Drawing

function New-ResizedPng($srcPath, $destPath, $w, $h) {
    $src = [System.Drawing.Image]::FromFile($srcPath)
    $dest = New-Object System.Drawing.Bitmap($w, $h, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $g = [System.Drawing.Graphics]::FromImage($dest)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
    $g.Clear([System.Drawing.Color]::Transparent)
    $g.DrawImage($src, 0, 0, $w, $h)
    $dest.Save($destPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $g.Dispose()
    $dest.Dispose()
    $src.Dispose()
    Write-Host "Created $destPath ($w x $h)"
}

$logo = (Resolve-Path "public\logo.png").Path

New-ResizedPng $logo "public\favicon-16x16.png" 16 16
New-ResizedPng $logo "public\favicon-32x32.png" 32 32
New-ResizedPng $logo "public\favicon-48x48.png" 48 48
New-ResizedPng $logo "public\favicon-96x96.png" 96 96
New-ResizedPng $logo "public\favicon-192x192.png" 192 192
New-ResizedPng $logo "public\favicon-512x512.png" 512 512
New-ResizedPng $logo "public\apple-touch-icon.png" 180 180

Write-Host "All PNG icons created successfully."

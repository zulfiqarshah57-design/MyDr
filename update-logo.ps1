$svg = '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right: 0.5rem;"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill="var(--primary-blue)" stroke="var(--primary-blue)"/><path d="M12 8v8M8 12h8" stroke="white" stroke-width="2"/></svg>'
$svglg = '<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right: 1rem;"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill="var(--primary-blue)" stroke="var(--primary-blue)"/><path d="M12 8v8M8 12h8" stroke="white" stroke-width="2"/></svg>'

Function ReplaceLogo {
    param ($file)
    $c = Get-Content $file -Raw
    
    # Header index
    $c = $c -replace '(?s)<div class="logo">\s*<a href="index\.html">My<span>Dr</span></a>\s*</div>', "<div class=`"logo`"><a href=`"index.html`" style=`"display: flex; align-items: center;`">$svg`My<span>Dr</span></a></div>"
    
    # Header pages
    $c = $c -replace '(?s)<div class="logo"><a href="\.\./index\.html">My<span>Dr</span></a></div>', "<div class=`"logo`"><a href=`"../index.html`" style=`"display: flex; align-items: center;`">$svg`My<span>Dr</span></a></div>"
    $c = $c -replace '(?s)<div class="logo">\s*<a href="\.\./index\.html">My<span>Dr</span></a>\s*</div>', "<div class=`"logo`"><a href=`"../index.html`" style=`"display: flex; align-items: center;`">$svg`My<span>Dr</span></a></div>"
    
    # Footer
    $c = $c -replace '<div class="logo">My<span>Dr</span></div>', "<div class=`"logo`" style=`"display: flex; align-items: center;`">$svg`My<span>Dr</span></div>"
    
    # Admin
    $c = $c -replace '<div class="logo">My<span>Dr</span> Admin</div>', "<div class=`"logo`" style=`"display: flex; align-items: center;`">$svg`My<span>Dr</span> Admin</div>"
    
    # About large logo
    $c = $c -replace '<div class="logo" style="font-size: 3rem; margin-bottom: 2rem;">My<span>Dr</span></div>', "<div class=`"logo`" style=`"font-size: 3rem; margin-bottom: 2rem; display: flex; align-items: center; justify-content: center;`">$svglg`My<span>Dr</span></div>"

    Set-Content $file -Value $c
}

$files = @("index.html", "pages\about.html", "pages\admin.html", "pages\book.html", "pages\contact.html", "pages\doctor-profile.html", "pages\find-doctors.html", "pages\privacy.html", "pages\specialities.html")

foreach ($f in $files) {
    if (Test-Path "c:\Users\Unique\Desktop\My Dr\$f") {
        ReplaceLogo "c:\Users\Unique\Desktop\My Dr\$f"
        Write-Output "Updated $f"
    } else {
        Write-Output "Skipped $f - not found"
    }
}

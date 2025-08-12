console.log("Script Runnning.......")
document.querySelector('.cross').style.display = 'none';
document.querySelector('.hamburger').addEventListener("click", ()=>{

    document.querySelector('.sidebar').classList.toggle('sidebarGo');
    if(document.querySelector('.sidebar').classList.contains('sidebarGo')){
        // Sidebar is open -> show cross, hide hamburger
      document.querySelector('.ham').style.display='inline'
      document.querySelector('.cross').style.display='none'
    }
    else{
        // Sidebar is closed -> show hamburger, hide cross
        document.querySelector('.ham').style.display='none'
        setTimeout(()=>{
            document.querySelector('.cross').style.display='inline'
        },350);
    }
})
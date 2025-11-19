const redirect = sessionStorage.getItem("redirect");
if (redirect && redirect !== "/" && redirect !== "/index.html") {
    sessionStorage.removeItem("redirect");
    window.history.replaceState(null, "", redirect);
}
# Lab Prework

!!! info "When to use this page"
    Use the Lab Prework **only if** one of these applies to you:

    - You did **not** complete the [Pre-requisites](pre_req_wxcc.md) in your own tenant, so you need the complete lab environment provided for the Bootcamp.
    - You completed the tenant Pre-requisites, but you want to use the **provided Webex Bank Airtable base** as your customer repository instead of building your own.

    If you completed all the Pre-requisites in your own tenant, including your own Airtable base, you do **not** need this page.

The Lab Prework provisions your test customer record in the Airtable base and, if you choose a Cisco lab, assigns you a lab POD.

<div class="admonition warning" id="preworkRequiredBanner" style="display:none;">
  <p class="admonition-title">Prework required</p>
  <p>You need to complete the Lab Prework before starting the Labs. Please finish the steps below first.</p>
</div>

<p><a href="app.html" target="_blank">Open in a new tab ↗</a> &nbsp;·&nbsp; <a href="admin.html" target="_blank">Admin (password protected) ↗</a></p>

<iframe id="labPreworkFrame" src="app.html" style="width:100%; min-height:500px; border:none;" title="Lab Prework"></iframe>

<script>
(function () {
  var frame = document.getElementById("labPreworkFrame");
  function resizeFrame() {
    var top = frame.getBoundingClientRect().top;
    var available = window.innerHeight - top - 24;
    frame.style.setProperty("height", Math.max(500, available) + "px", "important");
  }
  resizeFrame();
  window.addEventListener("resize", resizeFrame);
  window.addEventListener("load", resizeFrame);
  setTimeout(resizeFrame, 300);

  if (window.location.search.indexOf("prework_required=1") !== -1) {
    var banner = document.getElementById("preworkRequiredBanner");
    if (banner) banner.style.display = "block";
  }
})();
</script>

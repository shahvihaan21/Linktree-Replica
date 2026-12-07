(function () {
  function isMobileDevice() {
    if (navigator.userAgentData && navigator.userAgentData.mobile === true) {
      return true;
    }
    var ua = navigator.userAgent || '';
    if (/Android|webOS|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua)) {
      return true;
    }
    if (window.matchMedia && window.matchMedia('(max-width: 767px)').matches) {
      return true;
    }
    return false;
  }

  var path = window.location.pathname || '/';
  if (!path.startsWith('/mobile') && isMobileDevice()) {
    window.location.replace('/mobile/' + window.location.search + window.location.hash);
  }
})();

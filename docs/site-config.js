// Copyright (c) 2026 John Beimfohr. All rights reserved.
window.NORTHSTAR_SITE_CONFIG = {
	leadEndpoint: "/.netlify/functions/submit-lead",
	leadMethod: "POST",
	leadSuccessMessage: "Consultation request submitted successfully. NorthStar will receive the details.",
	leadFailureMessage: "The submission endpoint is not responding. Please try again or email NorthStar directly at northstarconsulting@gmail.com.",
	fallbackToEmail: false
};

// GitHub Pages cannot run the Netlify function, so there the form opens the visitor's email app instead.
if (/\.github\.io$/.test(location.hostname)) {
	window.NORTHSTAR_SITE_CONFIG.leadEndpoint = "";
	window.NORTHSTAR_SITE_CONFIG.fallbackToEmail = true;
}

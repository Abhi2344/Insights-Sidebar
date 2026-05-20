frappe.provide("dynamic_insights");

function load_sidebar() {
    frappe.call({
        method: "dynamic_insights.insights_sidebar.get_sidebar_items",
        callback: function (r) {
            if (!r.message) return;

            let items = r.message;

            let sidebar = document.querySelector(".layout-side-section");

            if (!sidebar) return;

            let container = document.createElement("div");
            container.className = "custom-insights-sidebar";

            items.forEach(item => {
                let el = document.createElement("div");
                el.innerText = item.label;
                el.className = "sidebar-item";

                el.onclick = () => {
                    frappe.set_route("dynamic-insights", item.dashboard);
                };

                container.appendChild(el);
            });

            sidebar.appendChild(container);
        }
    });
}

frappe.after_ajax(() => {
    load_sidebar();
});
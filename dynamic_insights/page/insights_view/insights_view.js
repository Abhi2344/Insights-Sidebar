frappe.pages['insights-view'].on_page_load = function(wrapper) {

    const page = frappe.ui.make_app_page({
        parent: wrapper,
        title: 'Insights Dashboard',
        single_column: true
    });

    $(wrapper).html(`
        <div class="insights-dashboard-wrapper">
            <iframe
                id="insights-dashboard-frame"
                style="
                    width:100%;
                    height:calc(100vh - 90px);
                    border:none;
                    border-radius:8px;
                    background:#fff;
                ">
            </iframe>
        </div>
    `);
};

frappe.pages['insights-view'].on_page_show = async function(wrapper) {

    const route = frappe.get_route();

    const dashboard_route = route[1];

    const response = await frappe.call({
        method: "dynamic_insights.api.get_sidebar_dashboards"
    });

    const dashboard = response.message.find(
        d => d.route === dashboard_route
    );

    if (!dashboard) {

        frappe.throw(__("Not Allowed"));

        return;
    }

    document.getElementById(
        "insights-dashboard-frame"
    ).src = `/app/insights/${dashboard.dashboard}`;
};
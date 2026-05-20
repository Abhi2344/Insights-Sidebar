import frappe
from frappe.model.document import Document

class InsightsSidebarConfig(Document):

    def on_update(self):
        frappe.cache().delete_value("get_sidebar_dashboards")

    def on_trash(self):
        frappe.cache().delete_value("get_sidebar_dashboards")
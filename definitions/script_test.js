publish("test_source", {
    type: "view",
    schema: "de_testing"
}).query("SELECT * FROM `lakehouse-prod-394907.buymed_circa_v2_backup.inventory_allocation` LIMIT 100");
publish("test_summary", {
    type: "view",
    schema: "de_testing"
}).query(ctx => `SELECT COUNT(*) AS total FROM ${ctx.ref("test_source")}`);
assert("test_source_not_empty").query(ctx => `SELECT total FROM ${ctx.ref("test_summary")} WHERE total = 0`);

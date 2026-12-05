
const { test } = require("node:test");
const assert = require("node:assert");

const BASE_URL = process.env.BASE_URL || "http://localhost:8000";

test("GET /health should return 200", async () => {

    const response = await fetch(`${BASE_URL}/health`);
     
    assert.strictEqual(response.status, 200);

    const data = await response.json();

    assert.strictEqual(data.status, "ok");
    assert.strictEqual(data.message, "API is healthy1");

});

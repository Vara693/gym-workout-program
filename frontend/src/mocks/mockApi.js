import MockAdapter from "axios-mock-adapter";
import api from "../services/api.js";

export function setupMockApi() {
	if (import.meta.env.PROD) return;
	const mock = new MockAdapter(api, { delayResponse: 400 });

	mock.onPost("/auth/login").reply((config) => {
		const body = JSON.parse(config.data || "{}");
		return [200, { id: 1, name: body.email, role: body.role || "member", token: "dev-token" }];
	});

	mock.onGet("/stats/overview").reply(200, {
		totalMembers: 120,
		totalTrainers: 8,
		attendanceToday: 76,
		avgBmi: 24.7,
	});

	mock.onAny().passThrough();
}



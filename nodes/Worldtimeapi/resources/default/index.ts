import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "GET Ip",
					"value": "GET Ip",
					"action": "request the current time based on the ip of the request. note: this is a \"best guess\" obtained from open-source data.",
					"description": "request the current time based on the ip of the request. note: this is a \"best guess\" obtained from open-source data.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/ip"
						}
					}
				},
				{
					"name": "GET Ip Txt",
					"value": "GET Ip Txt",
					"action": "request the current time based on the ip of the request. note: this is a \"best guess\" obtained from open-source data.",
					"description": "request the current time based on the ip of the request. note: this is a \"best guess\" obtained from open-source data.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/ip.txt"
						}
					}
				},
				{
					"name": "GET Timezone",
					"value": "GET Timezone",
					"action": "a listing of all timezones.",
					"description": "a listing of all timezones.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/timezone"
						}
					}
				},
				{
					"name": "GET Timezone Txt",
					"value": "GET Timezone Txt",
					"action": "a listing of all timezones.",
					"description": "a listing of all timezones.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/timezone.txt"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /ip",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Ip"
					]
				}
			}
		},
		{
			"displayName": "GET /ip.txt",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Ip Txt"
					]
				}
			}
		},
		{
			"displayName": "GET /timezone",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Timezone"
					]
				}
			}
		},
		{
			"displayName": "GET /timezone.txt",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Timezone Txt"
					]
				}
			}
		},
];

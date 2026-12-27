import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';

export class SerpWiz implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'SerpWiz',
		name: 'serpWiz',
		icon: { light: 'file:../../icons/serpwiz.svg', dark: 'file:../../icons/serpwiz.dark.svg' },
		group: ['input'],
		version: 1,
		subtitle: '={{$parameter["operation"]}}',
		description: 'Get real-time Google Search and Google Maps results, and check Google rankings',
		defaults: {
			name: 'SerpWiz',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'serpWizApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: 'https://api.serpwiz.com',
			headers: {
				Accept: 'application/json',
			},
		},
		properties: [
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Check Google Rank',
						value: 'checkRank',
						action: 'Check domain rank in search results',
						description:
							'Find where a domain ranks in Google for a keyword (1 query per results page checked)',
						routing: {
							request: {
								method: 'GET',
								url: '/v1/google/rank',
							},
						},
					},
					{
						name: 'Check Maps Rank',
						value: 'checkMapsRank',
						action: 'Check business rank in map results',
						description:
							'Find where a business ranks in Google Maps for a search, out of up to 200 places (1 query)',
						routing: {
							request: {
								method: 'GET',
								url: '/v1/google/maps/rank',
							},
						},
					},
					{
						name: 'Get Account',
						value: 'account',
						action: 'Get account balance',
						description: 'Get remaining queries, plan and rate limit (free)',
						routing: {
							request: {
								method: 'GET',
								url: '/v1/account',
							},
						},
					},
					{
						name: 'Search Google',
						value: 'search',
						action: 'Search web results',
						description:
							'Get organic results, ads, top stories, knowledge panel and related searches (1 query per page)',
						routing: {
							request: {
								method: 'GET',
								url: '/v1/google/search',
							},
							output: {
								postReceive: [
									{
										type: 'rootProperty',
										enabled: '={{ !$parameter.searchFields.fullResponse }}',
										properties: {
											property: 'results',
										},
									},
								],
							},
						},
					},
					{
						name: 'Search Google Maps',
						value: 'maps',
						action: 'Search places in map results',
						description:
							'Get up to 200 places per search with phone, website, rating and hours (1 query)',
						routing: {
							request: {
								method: 'GET',
								url: '/v1/google/maps',
							},
							output: {
								postReceive: [
									{
										type: 'rootProperty',
										enabled: '={{ !$parameter.mapsFields.fullResponse }}',
										properties: {
											property: 'results',
										},
									},
									{
										type: 'setKeyValue',
										enabled: '={{ $parameter.simplify && !$parameter.mapsFields.fullResponse }}',
										properties: {
											placeId: '={{ $responseItem.placeId }}',
											title: '={{ $responseItem.title }}',
											categoryName: '={{ $responseItem.categoryName }}',
											address: '={{ $responseItem.address }}',
											phone: '={{ $responseItem.phone }}',
											website: '={{ $responseItem.website }}',
											rating: '={{ $responseItem.rating }}',
											reviewsCount: '={{ $responseItem.reviewsCount }}',
											latitude: '={{ $responseItem.latitude }}',
											longitude: '={{ $responseItem.longitude }}',
										},
									},
								],
							},
						},
					},
				],
				default: 'search',
			},

			// Query, shared by the search, maps and rank operations
			{
				displayName: 'Query',
				name: 'query',
				type: 'string',
				default: '',
				required: true,
				placeholder: 'e.g. best crm for startups',
				description:
					'What to search for, as you would type it into Google. Google search operators work too.',
				displayOptions: {
					show: {
						operation: ['search', 'checkRank'],
					},
				},
				routing: {
					send: {
						type: 'query',
						property: 'q',
					},
				},
			},
			{
				displayName: 'Query',
				name: 'mapsQuery',
				type: 'string',
				default: '',
				required: true,
				placeholder: 'e.g. dentists in austin tx',
				description: 'What to search for, as you would type it into Google Maps',
				displayOptions: {
					show: {
						operation: ['maps', 'checkMapsRank'],
					},
				},
				routing: {
					send: {
						type: 'query',
						property: 'q',
					},
				},
			},

			// Check Google Rank
			{
				displayName: 'Domain',
				name: 'domain',
				type: 'string',
				default: '',
				required: true,
				placeholder: 'e.g. example.com',
				description: 'The site to find in the results. Subdomains count.',
				displayOptions: {
					show: {
						operation: ['checkRank'],
					},
				},
				routing: {
					send: {
						type: 'query',
						property: 'domain',
					},
				},
			},

			// Check Maps Rank
			{
				displayName: 'Business',
				name: 'business',
				type: 'string',
				default: '',
				required: true,
				placeholder: 'e.g. joesdental.com',
				description: 'The business website or part of its name',
				displayOptions: {
					show: {
						operation: ['checkMapsRank'],
					},
				},
				routing: {
					send: {
						type: 'query',
						property: 'business',
					},
				},
			},

			// Search Google Maps
			{
				displayName: 'Limit',
				name: 'limit',
				type: 'number',
				default: 50,
				typeOptions: {
					minValue: 1,
					maxValue: 200,
				},
				description: 'Max number of results to return',
				displayOptions: {
					show: {
						operation: ['maps'],
					},
				},
				routing: {
					send: {
						type: 'query',
						property: 'num',
					},
				},
			},
			{
				displayName: 'Simplify',
				name: 'simplify',
				type: 'boolean',
				default: true,
				description:
					'Whether to return a simplified version of the response instead of the raw data',
				displayOptions: {
					show: {
						operation: ['maps'],
					},
				},
			},

			// Additional fields: Search Google
			{
				displayName: 'Additional Fields',
				name: 'searchFields',
				type: 'collection',
				placeholder: 'Add Field',
				default: {},
				displayOptions: {
					show: {
						operation: ['search'],
					},
				},
				options: [
					{
						displayName: 'Country',
						name: 'country',
						type: 'string',
						default: 'us',
						placeholder: 'e.g. us',
						description: 'Two-letter country code to search from',
						routing: {
							send: {
								type: 'query',
								property: 'gl',
							},
						},
					},
					{
						displayName: 'Full Response',
						name: 'fullResponse',
						type: 'boolean',
						default: true,
						description:
							'Whether to return the whole response (results, ads, top stories, knowledge panel and related searches) as one item instead of one item per result',
					},
					{
						displayName: 'Language',
						name: 'language',
						type: 'string',
						default: 'en',
						placeholder: 'e.g. en',
						description: 'Interface language code',
						routing: {
							send: {
								type: 'query',
								property: 'hl',
							},
						},
					},
					{
						displayName: 'Page',
						name: 'page',
						type: 'number',
						default: 1,
						typeOptions: {
							minValue: 1,
							maxValue: 100,
						},
						description: 'Results page to return, 10 results per page. Each page costs 1 query.',
						routing: {
							send: {
								type: 'query',
								property: 'page',
							},
						},
					},
					{
						displayName: 'Results Country',
						name: 'resultsCountry',
						type: 'string',
						default: '',
						placeholder: 'e.g. countryUS',
						description: 'Only return results from this country',
						routing: {
							send: {
								type: 'query',
								property: 'cr',
							},
						},
					},
					{
						displayName: 'Results Language',
						name: 'resultsLanguage',
						type: 'string',
						default: '',
						placeholder: 'e.g. lang_en',
						description: 'Only return results in this language',
						routing: {
							send: {
								type: 'query',
								property: 'lr',
							},
						},
					},
					{
						displayName: 'Time Range',
						name: 'timeRange',
						type: 'options',
						default: 'qdr:d',
						description: 'Only return results from this period, or match the query word for word',
						options: [
							{
								name: 'Past Day',
								value: 'qdr:d',
							},
							{
								name: 'Past Hour',
								value: 'qdr:h',
							},
							{
								name: 'Past Month',
								value: 'qdr:m',
							},
							{
								name: 'Past Week',
								value: 'qdr:w',
							},
							{
								name: 'Past Year',
								value: 'qdr:y',
							},
							{
								name: 'Verbatim',
								value: 'li:1',
							},
						],
						routing: {
							send: {
								type: 'query',
								property: 'tbs',
							},
						},
					},
				],
			},

			// Additional fields: Search Google Maps
			{
				displayName: 'Additional Fields',
				name: 'mapsFields',
				type: 'collection',
				placeholder: 'Add Field',
				default: {},
				displayOptions: {
					show: {
						operation: ['maps'],
					},
				},
				options: [
					{
						displayName: 'Country',
						name: 'country',
						type: 'string',
						default: 'us',
						placeholder: 'e.g. us',
						description: 'Two-letter country code',
						routing: {
							send: {
								type: 'query',
								property: 'gl',
							},
						},
					},
					{
						displayName: 'Full Response',
						name: 'fullResponse',
						type: 'boolean',
						default: true,
						description:
							'Whether to return the whole response as one item instead of one item per place',
					},
					{
						displayName: 'Include Photos',
						name: 'includePhotos',
						type: 'boolean',
						default: true,
						description:
							'Whether to include photos of each place. Turn off Simplify to see them.',
						routing: {
							send: {
								type: 'query',
								property: 'images',
							},
						},
					},
					{
						displayName: 'Include Place Details',
						name: 'includePlaceDetails',
						type: 'boolean',
						default: true,
						description:
							'Whether to include full place details such as hours, amenities and owner. Turn off Simplify to see them.',
						routing: {
							send: {
								type: 'query',
								property: 'place_details',
							},
						},
					},
					{
						displayName: 'Include Popular Times',
						name: 'includePopularTimes',
						type: 'boolean',
						default: true,
						description:
							'Whether to include popular-times histograms and live busyness. Turn off Simplify to see them.',
						routing: {
							send: {
								type: 'query',
								property: 'popular_times',
							},
						},
					},
					{
						displayName: 'Include Reviews',
						name: 'includeReviews',
						type: 'boolean',
						default: true,
						description:
							'Whether to include reviews of each place at no extra cost. Turn off Simplify to see them.',
						routing: {
							send: {
								type: 'query',
								property: 'reviews',
							},
						},
					},
					{
						displayName: 'Language',
						name: 'language',
						type: 'string',
						default: 'en',
						placeholder: 'e.g. en',
						description: 'Language code',
						routing: {
							send: {
								type: 'query',
								property: 'hl',
							},
						},
					},
					{
						displayName: 'Latitude',
						name: 'latitude',
						type: 'number',
						default: 0,
						typeOptions: {
							minValue: -90,
							maxValue: 90,
							numberPrecision: 6,
						},
						description: 'Latitude of the search center',
						routing: {
							send: {
								type: 'query',
								property: 'lat',
							},
						},
					},
					{
						displayName: 'Location',
						name: 'location',
						type: 'string',
						default: '',
						placeholder: 'e.g. Austin, TX',
						description: 'City or area to search in',
						routing: {
							send: {
								type: 'query',
								property: 'location',
							},
						},
					},
					{
						displayName: 'Longitude',
						name: 'longitude',
						type: 'number',
						default: 0,
						typeOptions: {
							minValue: -180,
							maxValue: 180,
							numberPrecision: 6,
						},
						description: 'Longitude of the search center',
						routing: {
							send: {
								type: 'query',
								property: 'lng',
							},
						},
					},
					{
						displayName: 'Max Photos',
						name: 'maxPhotos',
						type: 'number',
						default: 5,
						typeOptions: {
							minValue: 1,
							maxValue: 20,
						},
						description: 'Max number of photos per place',
						routing: {
							send: {
								type: 'query',
								property: 'max_images',
							},
						},
					},
					{
						displayName: 'Max Reviews',
						name: 'maxReviews',
						type: 'number',
						default: 20,
						typeOptions: {
							minValue: 1,
							maxValue: 1000,
						},
						description: 'Max number of reviews per place',
						routing: {
							send: {
								type: 'query',
								property: 'max_reviews',
							},
						},
					},
					{
						displayName: 'Only Matching Places',
						name: 'onlyMatching',
						type: 'boolean',
						default: true,
						description:
							'Whether to leave out places whose name and categories do not match the search',
						routing: {
							send: {
								type: 'query',
								property: 'only_matching',
							},
						},
					},
					{
						displayName: 'Radius',
						name: 'radius',
						type: 'number',
						default: 5,
						typeOptions: {
							minValue: 0,
							maxValue: 100,
						},
						description: 'Search radius around the latitude and longitude, in kilometers',
						routing: {
							send: {
								type: 'query',
								property: 'radius_km',
							},
						},
					},
					{
						displayName: 'Reviews Sort Order',
						name: 'reviewsSort',
						type: 'options',
						default: 'most_relevant',
						description: 'Order in which to return reviews',
						options: [
							{
								name: 'Highest Rating',
								value: 'highest_rating',
							},
							{
								name: 'Lowest Rating',
								value: 'lowest_rating',
							},
							{
								name: 'Most Relevant',
								value: 'most_relevant',
							},
							{
								name: 'Newest',
								value: 'newest',
							},
						],
						routing: {
							send: {
								type: 'query',
								property: 'reviews_sort',
							},
						},
					},
					{
						displayName: 'Skip Closed Places',
						name: 'skipClosed',
						type: 'boolean',
						default: true,
						description: 'Whether to leave out temporarily or permanently closed places',
						routing: {
							send: {
								type: 'query',
								property: 'skip_closed',
							},
						},
					},
					{
						displayName: 'Zoom',
						name: 'zoom',
						type: 'number',
						default: 14,
						typeOptions: {
							minValue: 1,
							maxValue: 21,
						},
						description: 'Map zoom level, from 1 (world) to 21 (building)',
						routing: {
							send: {
								type: 'query',
								property: 'zoom',
							},
						},
					},
				],
			},

			// Additional fields: Check Google Rank
			{
				displayName: 'Additional Fields',
				name: 'rankFields',
				type: 'collection',
				placeholder: 'Add Field',
				default: {},
				displayOptions: {
					show: {
						operation: ['checkRank'],
					},
				},
				options: [
					{
						displayName: 'Competitors',
						name: 'competitors',
						type: 'string',
						default: '',
						placeholder: 'e.g. rival.com,other.com',
						description: 'Up to 5 domains, comma-separated, to rank from the same pages for free',
						routing: {
							send: {
								type: 'query',
								property: 'competitors',
							},
						},
					},
					{
						displayName: 'Country',
						name: 'country',
						type: 'string',
						default: 'us',
						placeholder: 'e.g. us',
						description: 'Two-letter country code to search from',
						routing: {
							send: {
								type: 'query',
								property: 'gl',
							},
						},
					},
					{
						displayName: 'Depth',
						name: 'depth',
						type: 'number',
						default: 1,
						typeOptions: {
							minValue: 1,
							maxValue: 10,
						},
						description:
							'Results pages to look through, 10 results each. The check stops at the page where the domain appears, and each page fetched costs 1 query.',
						routing: {
							send: {
								type: 'query',
								property: 'depth',
							},
						},
					},
					{
						displayName: 'Language',
						name: 'language',
						type: 'string',
						default: 'en',
						placeholder: 'e.g. en',
						description: 'Interface language code',
						routing: {
							send: {
								type: 'query',
								property: 'hl',
							},
						},
					},
				],
			},

			// Additional fields: Check Maps Rank
			{
				displayName: 'Additional Fields',
				name: 'mapsRankFields',
				type: 'collection',
				placeholder: 'Add Field',
				default: {},
				displayOptions: {
					show: {
						operation: ['checkMapsRank'],
					},
				},
				options: [
					{
						displayName: 'Competitors',
						name: 'competitors',
						type: 'string',
						default: '',
						placeholder: 'e.g. Smile Dental,brightsmiles.com',
						description: 'Up to 5 business names or websites, comma-separated',
						routing: {
							send: {
								type: 'query',
								property: 'competitors',
							},
						},
					},
					{
						displayName: 'Country',
						name: 'country',
						type: 'string',
						default: 'us',
						placeholder: 'e.g. us',
						description: 'Two-letter country code',
						routing: {
							send: {
								type: 'query',
								property: 'gl',
							},
						},
					},
					{
						displayName: 'Language',
						name: 'language',
						type: 'string',
						default: 'en',
						placeholder: 'e.g. en',
						description: 'Language code',
						routing: {
							send: {
								type: 'query',
								property: 'hl',
							},
						},
					},
					{
						displayName: 'Latitude',
						name: 'latitude',
						type: 'number',
						default: 0,
						typeOptions: {
							minValue: -90,
							maxValue: 90,
							numberPrecision: 6,
						},
						description: 'Latitude to search around',
						routing: {
							send: {
								type: 'query',
								property: 'lat',
							},
						},
					},
					{
						displayName: 'Location',
						name: 'location',
						type: 'string',
						default: '',
						placeholder: 'e.g. Miami, FL',
						description: 'City or area to search in',
						routing: {
							send: {
								type: 'query',
								property: 'location',
							},
						},
					},
					{
						displayName: 'Longitude',
						name: 'longitude',
						type: 'number',
						default: 0,
						typeOptions: {
							minValue: -180,
							maxValue: 180,
							numberPrecision: 6,
						},
						description: 'Longitude to search around',
						routing: {
							send: {
								type: 'query',
								property: 'lng',
							},
						},
					},
					{
						displayName: 'Zoom',
						name: 'zoom',
						type: 'number',
						default: 14,
						typeOptions: {
							minValue: 1,
							maxValue: 21,
						},
						description: 'Map zoom level, from 1 (world) to 21 (building)',
						routing: {
							send: {
								type: 'query',
								property: 'zoom',
							},
						},
					},
				],
			},
		],
	};
}

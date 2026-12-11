/**
 * Proclaim app command API authentication response from /appCommand/authenticate
 */
export interface ProclaimAppCommandAPIAuthResponse {
	proclaimAuthToken: string
}

/**
 * Proclaim Local Wi-Fi API authentication response from /auth/control
 */
export interface ProclaimLocalWiFiAPIAuthResponse {
	authenticationToken: string
	connectionId: string
}

export interface ProclaimLocalRemoteVersion {
	major: number
	minor: number
	build: number
	revision: number
}

/**
 * Aspect ratio options
 */
export enum AspectRatio {
	SixteenByNine = 'SixteenByNine',
	FourByThree = 'FourByThree',
}

/**
 * A Proclaim presentation - response from /presentations/onair endpoint
 */
export interface Presentation {
	sessionId: string // GUID, distinct from the on-air session ID returned from /onair/session
	groupId: string // The group that the presentation belongs to
	groupName: string // Name of the group that the presentation belongs to
	id: string // GUID
	localRevision: number // Timestamp of the last time the presentation was modified
	title: string // Presentation title, e.g. "Sunday Service"
	logoServiceItemId: string
	dateGiven: number // The service date, but not time of day
	startTime: number // When the presentation went on-air, *not* the scheduled start time!
	aspectRatio: AspectRatio // The aspect ratio of the presentation
	warmupStartIndex: number // Index of the first service item in the warmup service section
	serviceStartIndex: number // Index of the first service item in the service section
	postServiceStartIndex: number // Index of the first service item in the post-service section
	serviceItems: ServiceItem[] // The service items within the presentation
}

/**
 * Service item types that can be displayed on the screen
 */
export enum DisplayableServiceItemKind {
	Announcement = 'Announcement',
	Announcement2 = 'Announcement2',
	BiblePassage = 'BiblePassage',
	BibleTrivia = 'BibleTrivia',
	Clone = 'Clone',
	Content = 'Content',
	ImageSlideshow = 'ImageSlideshow',
	OnScreenBible = 'OnScreenBible',
	PowerPoint = 'PowerPoint',
	PowerPointDriven = 'PowerPointDriven',
	SongLyrics = 'SongLyrics',
	Video = 'Video',
	WebPage = 'WebPage',
	SurveyQuestion = 'SurveyQuestion',
	SurveyResults = 'SurveyResults',
}

/**
 * Service item types that cannot be displayed on the screen
 */
export enum NonDisplayableServiceItemKind {
	AudioRecordingCue = 'AudioRecordingCue',
	ConfidenceTimerCue = 'ConfidenceTimerCue',
	Grouping = 'Grouping',
	LiveStreamCue = 'LiveStreamCue',
	SermonEditorSection = 'SermonEditorSection', // At present it's just a guess that this is non-displayable
	StageDirectionCue = 'StageDirectionCue',
}

/**
 * All service item types
 */
export const ServiceItemKind = {
	...DisplayableServiceItemKind,
	...NonDisplayableServiceItemKind,
}

export type ServiceItemKind = keyof typeof ServiceItemKind

/**
 * An item within a presentation
 */
export interface ServiceItem {
	id: string // GUID of the service item
	title: string // Title of the service item
	notes: string // Notes for the service item
	kind: ServiceItemKind // The kind of service item, e.g. "SongLyrics"
	slides: Slide[] // The individual slides within the service item
}

/**
 * A slide within a service item
 */
export interface Slide {
	localRevision: number // Timestamp of the last time the slide was modified
	index: number // Slide index within the service item
}

/**
 * Proclaim on-air presentation status - response from /onair/statusChanged endpoint
 */
export interface PresentationStatus {
	presentationId: string // GUID
	presentationLocalRevision: number // Timestamp of the last time the presentation was modified
	status: {
		revision: number // Integer that increments each time the presentation output changes, e.g. when a slide is advanced
		itemId: string // GUID of the service item that is currently on-air
		slideIndex: number // Index of the slide that is currently on-air within the service item
		quickScreenKind: QuickScreenKind // The kind of quick screen that is currently on-air
		mediaState: MediaState // The current media state
	}
}

/**
 * Available Quick Screen types (at least, the ones that show up in PresentationStatus)
 */
export enum QuickScreenKind {
	None = 'None',
	NoText = 'NoText',
	Logo = 'Logo',
	Blank = 'Blank',
	Custom = 'Custom',
	OnScreenBible = 'OnScreenBible',
}

/**
 * Media States
 */
export enum MediaState {
	None = '',
	Paused = 'Paused',
	Playing = 'Playing',
	Stopped = 'Stopped',
}

/**
 * Parts of the service
 */
export enum ServicePart {
	PreService = 'Pre Service',
	Warmup = 'Warm Up',
	Service = 'Service',
	PostService = 'Post Service',
}

export enum SimpleAppCommand {
	// Slides
	NextSlide = 'NextSlide',
	PreviousSlide = 'PreviousSlide',
	NextServiceItem = 'NextServiceItem',
	PreviousServiceItem = 'PreviousServiceItem',

	// Service Parts
	StartPreService = 'StartPreService',
	StartWarmUp = 'StartWarmUp',
	StartService = 'StartService',
	StartPostService = 'StartPostService',

	// Media
	NextAudioItem = 'NextAudioItem',
	PreviousPreviousAudioItem = 'PreviousPreviousAudioItem', // sic
	VideoRestart = 'VideoRestart',
	VideoRewind = 'VideoRewind',
	VideoFastForward = 'VideoFastForward',
	VideoPlay = 'VideoPlay',
	VideoPause = 'VideoPause',

	// Quick Screens
	ShowBlankQuickScreen = 'ShowBlankQuickScreen',
	ShowLogoQuickScreen = 'ShowLogoQuickScreen',
	ShowNoTextQuickScreen = 'ShowNoTextQuickScreen',
	ShowFloatingHeartsQuickScreen = 'ShowFloatingHeartsQuickScreen',
	ShowFloatingAmensQuickScreen = 'ShowFloatingAmensQuickScreen',
	ShowAmenQuickScreen = 'ShowAmenQuickScreen',
	ShowHallelujahQuickScreen = 'ShowHallelujahQuickScreen',
	ShowPraiseTheLordQuickScreen = 'ShowPraiseTheLordQuickScreen',
	ShowHeIsRisenQuickScreen = 'ShowHeIsRisenQuickScreen',
	ShowHeIsRisenWhiteQuickScreen = 'ShowHeIsRisenWhiteQuickScreen',
	ShowText = 'ShowText',
	ShowLastSlide = 'ShowLastSlide',

	// On/Off Air
	GoOnAir = 'GoOnAir',
	GoOffAir = 'GoOffAir',
}

export enum IndexedAppCommand {
	GoToSlide = 'GoToSlide',
	GoToServiceItem = 'GoToServiceItem',
	GoToSong = 'GoToSong',
	ShowCustomQuickScreen = 'ShowCustomQuickScreen',
	ShowSongLyricsVerseByIndex = 'ShowSongLyricsVerseByIndex',
	ShowSongLyricsBridgeByIndex = 'ShowSongLyricsBridgeByIndex',
	ShowSongLyricsChorusByIndex = 'ShowSongLyricsChorusByIndex',
	ShowSongLyricsPreChorusByIndex = 'ShowSongLyricsPreChorusByIndex',
	ShowSongLyricsEndingByIndex = 'ShowSongLyricsEndingByIndex',
	ShowSongLyricsInterludeByIndex = 'ShowSongLyricsInterludeByIndex',
	ShowSongLyricsTagByIndex = 'ShowSongLyricsTagByIndex',
}

/**
 * Any App Command whether indexed or not
 */
export const AppCommand = {
	...SimpleAppCommand,
	...IndexedAppCommand,
}

export type AppCommand = keyof typeof AppCommand

/**
 * A grouping of service items with a title, ID (of the 'Grouping' item that opens the group),
 * and indices of the opening and closing 'Grouping items
 */
export interface ServiceItemGrouping {
	title: string
	id: string
	first: number
	last: number
}

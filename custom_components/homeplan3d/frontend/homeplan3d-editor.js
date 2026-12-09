var Cu={view:"3D",editor:"Editor",all_floors:"All floors",no_building:"No floor plan yet.",no_building_admin:"No floor plan yet. Draw your first floor in the editor.",open_editor:"Open editor",phone_hint:"Drawing works best on a PC or tablet \u2013 on a phone you can look around and control your home.",loading:"Loading \u2026",load_error:"Loading failed",error_webgl:"The browser is not providing 3D graphics (WebGL) right now \u2013 your plan is fine. Close the browser or app completely and start it again; if that does not help, turn on hardware acceleration in the browser settings or restart the computer.",saving:"Saving \u2026",saved:"Saved",save_error:"Saving failed",save_failed_detail:"Saving failed: {error}. Your changes are kept in this browser.",needs_restart:"A new version of HomePlan 3D ({frontend}) is installed, but Home Assistant still runs {version}. Please restart Home Assistant \u2013 until then saving may fail.",needs_reload:"This page still shows HomePlan 3D {frontend}, Home Assistant already has {backend}. Please reload the page; in the companion app: Settings \u2192 Companion app \u2192 Reset frontend cache.",reload_page:"Reload",needs_restart_old:"A new version of HomePlan 3D is installed, but Home Assistant still runs an older one. Please restart Home Assistant \u2013 until then saving fails.",draft_found:"Unsaved changes from {time} found.",zoom_style:"When zooming in",zoom_late_early:"early",zoom_scope_all:"All rooms",zoom_scope_room:"Only the room",zoom_scope_hint:"What turns into the style while zooming in: every room, or only the room you zoom into or tap \u2013 the rest of the house keeps the look set",zoom_late_late:"late",zoom_late_hint:"When the style sets in while zooming in: early (already on an opened floor) to late (only close up in a room)",zoom_style_off:"When zooming in: stays",zoom_style_hint:"From afar the house keeps the look set, zooming into a floor or a room blends it into this style \u2013 without reloading. Works when Neon, Blueprint or Day is chosen above.",holo_more:"more",holo_less:"less",draft_conflict:"The plan was saved on another device meanwhile \u2013 this newer plan is shown now. Your change from {time} was made on the older one and is not saved.",draft_restore:"Restore and save",draft_discard:"Discard",walls_auto:"Tall walls",walls_cut:"Cut",plain_off:"With furniture",plain_on:"Floor plan only",plain_hint:"Floor plan only: walls, doors, windows and stairs without furniture \u2013 the devices stay.",reset_view:"Overview",back:"Back",floor:"Floor",floors:"Floors",floor_from_ha:"Floors from Home Assistant:",level:"Level {n}",elevation:"Elevation (m)",height:"Ceiling height (m)",cut_height:"Cut height (m)",show_menu:"Show",tool_menu:"Tool",view_menu:"View",fit:"Whole plan",room:"Room",rooms:"Rooms",room_id:"ID (card option room:)",area:"Area",x:"X (m)",z:"Y (m)",width:"Width (m)",depth:"Depth (m)",points:"Corners",feed_drain:"Bottom drain",hp_side_right:"right",hp_side_left:"left",hp_side_back:"back",wv_cat_base:"Base cabinets & boards",wv_cat_hang:"Hanging",wv_cat_tall:"Tall cabinets",wv_cat_living:"Seating & beds",wv_cat_light:"Lights",wv_cat_pack:"From your packs",wv_cat_energy:"Energy",delete:"Delete",settings:"Settings",furn_extra:"Extra value at the symbol (sensor, e.g. water temperature)",roof_basics:"Roof shape",pendant_shade:"Shade",pendant_globe:"Globe",pendant_cone:"Cone",pendant_drum:"Drum",pkg_kitchen_row:"Kitchen row",pkg_kitchen_row_desc:"Row on the back wall with fridge, oven, sink, dishwasher and stove, wall cabinet, dining table with pendant",pkg_kitchen_l:"L-shaped kitchen",pkg_kitchen_l_desc:"Rows at the back and left, kitchen island with bar stools",pkg_bath:"Bathroom",pkg_bath_desc:"Washbasin, WC, bathtub, washing machine, downlight",pkg_bedroom:"Bedroom",pkg_bedroom_desc:"Double bed with two nightstands, wardrobe, chest of drawers, ceiling light",pkg_living:"Living room",pkg_living_desc:"TV board, sofa, coffee table, rug, armchair, shelf, floor lamp, plant",pkg_dining:"Dining room",pkg_dining_desc:"Table with four chairs, sideboard, pendant",pkg_office:"Office",pkg_office_desc:"Desk with office chair, two shelves, ceiling light",pkg_kids:"Kids' room",pkg_kids_desc:"Single bed, desk, shelf, rug",pkg_hall:"Hall",pkg_hall_desc:"Coat rack, two downlights",cancel:"Cancel",confirm_switch:"Really switch {name}?",grid:"Grid (m)",background_edit_hint:"While the mode is on: dragging the picture moves it, the handle at the bottom right scales it. Fit the picture to the scale first, then turn it.",hint_select:"Tap a room to select \xB7 drag corners \xB7 \u201C+\u201D on an edge inserts a corner \xB7 arrow keys nudge \xB7 Del deletes \xB7 Ctrl+Z",hint_rect:"Drag to draw a rectangle",hint_polygon:"Place corners \xB7 tap the first corner or press Enter to close \xB7 Esc cancels",area_m2:"{a} m\xB2",mat_wood:"Wood",mat_oak:"Oak",mat_tiles:"Tiles",mat_carpet:"Carpet",mat_stone:"Stone",mat_concrete:"Concrete",card_name:"HomePlan 3D",card_description:"Your home in 3D (neon).",stats:"{calls} draw calls \xB7 {tris} triangles",stats_fps:"{fps} fps (slowest frame {ms} ms)",stats_idle:"At rest (0 fps)",stats_busy_camera:"camera",stats_busy_floors:"floors",stats_busy_openings:"doors/windows",stats_busy_flash:"flash",stats_busy_roof:"roof",stats_busy_flow:"power flow",stats_busy_effect:"colour effect",stats_busy_robot:"robot",stats_busy_orbit:"camera turn",stats_busy_tint:"room tint",stats_busy_solar:"solar modules",stats_busy_sound:"music",stats_low:"tablet level, pixel ratio {r}",stats_full:"full level, pixel ratio {r}",floors_apart:"Apart",floors_stacked:"Stacked",roof_keep:"Roof stays",roof_keep_hint:"The roof stays on the house while zooming in instead of lifting and fading out",floor_rooms_one:"1 room",floor_rooms:"{n} rooms",plan_main:"Home",plan_pick:"Choose floor plan",plan_all:"All floor plans",plan_new:"New floor plan",plan_manage:"Manage floor plans",plan_alerts_elsewhere:"{n} warning(s) in another floor plan",card_plan:"Floor plan",plan_lights_on:"Lights on",plan_open_now:"Windows and doors open",plan_open_n:"{n} open",plan_site:"Property",plan_alert:"{plan}: {text}",plan_alert_go:"Show",card_rooms:"Only these rooms",card_rooms_hint:"Tap rooms on the plan: the card then shows only them, with their furniture and devices \u2013 for the kids' tablet or a holiday flat, say. A single room opens with its devices beside it. Empty: the whole house.",card_rooms_leave:"Other rooms may be opened",card_rooms_leave_hint:"Unticked, the tablet stays in these rooms.",quality:"Quality",quality_auto:"Auto",quality_low:"Tablet",quality_high:"High",state_on:"On",state_off:"Off",state_open:"Open",state_closed:"Closed",state_opening:"Opening",state_closing:"Closing",state_playing:"Playing",state_paused:"Paused",state_idle:"Idle",state_locked:"Locked",state_unlocked:"Unlocked",state_detected:"Detected",state_clear:"Clear",state_unavailable:"Unavailable",state_heat:"Heat",state_cool:"Cool",state_auto:"Auto",state_heat_cool:"Heat/cool",state_dry:"Dry",state_fan_only:"Fan",devices:"Devices",panel_lights:"Lights",panel_covers:"Covers",panel_climate:"Heating",panel_media:"Media",panel_switches:"Switches",panel_sensors:"Sensors",panel_scenes:"Scenes & scripts",panel_cameras:"Cameras",camera_live:"Open live view",through_camera:"Look through the camera",through_blend:"Blend",through_back:"Back to the view",through_full:"Full screen",through_full_hint:"The camera picture on the whole screen (Esc or Back ends it). Where the browser cannot do this, Home Assistant's camera view opens \u2013 with sound there too.",camera_mount:"Mount",camera_mount_wall:"Wall (looks along its rotation)",camera_mount_ceiling:"Ceiling (dome, all round)",camera_fov_short:"Angle \xB0",camera_reach_short:"Reach m",camera_tilt_short:"Tilt \xB0",camera_popup_open:"Look through the camera",state_recording:"Recording",state_streaming:"Streaming",room_cleaning:"Cleaning (robot vacuum)",panel_clean:"Vacuum",panel_everything_off:"Everything off ({n})",panel_fold_open:"Show devices",panel_fold_close:"Fold",panel_fold_lights:"\u{1F4A1} {n} on",voice_clean_started:"The robot vacuum is on its way: {room}.",voice_clean_none:"{room} has no cleaning set (editor \u2192 room \u2192 Cleaning).",voice_off_done:"{room}: {n} devices off.",voice_off_nothing:"{room}: everything is off already.",voice_noroom:"Which room? Say e.g. \u201Cvacuum the kitchen\u201D, or set where the tablet hangs.",voice_noroom_open:"Tap into a room first, then \u201Cthere\u201D means it.",panel_all_off:"All off",panel_all_on:"All on",view_options:"View: quality, look, markers, FPS",panel_all_open:"All up",panel_all_close:"All down",central:"Central: all lights, blinds and favourites",central_house:"Whole house",central_lights:"Lights",central_covers:"Blinds",central_on:"On",central_off:"Off",central_open:"Up",central_close:"Down",central_sure:"Sure?",central_favorites:"Favourites",central_no_favorites:'No favourites yet. Set scenes, scripts and switches in the editor under "Favourites".',view_settings:"Settings",view_settings_admin:"Only administrators can change these settings \u2013 they apply to the whole house.",view_settings_look:"Look",glass_size:"Size of the glass cards",glass_size_hint:"Energy, heat pump, car, devices and the other glass cards in the 3D view",view_settings_alerts:"Warnings",view_settings_control:"Controls",view_settings_more:"Every other setting is in the editor under \u2699 Settings.",lines_add:"Add",lines_new:"New entry \u2026",sheet_mic:"Speak",sheet_listening:"Listening \u2026",sheet_mic_failed:"Nothing understood \u2013 the microphone needs HTTPS and a voice pipeline with speech-to-text.",card_central:"Star with the central menu",card_central_hint:"All lights and blinds of the floor or the house and the favourites from the editor.",card_view_only:"View only",card_view_only_hint:"The card shows everything but switches nothing: a touch on a wall tablet cannot turn anything on or off by accident.",bg_map_1:"Tap an outer corner of the house in the picture.",bg_map_2:"Now tap the next corner of the same outer wall in the picture.",bg_map_3:"Now tap the same first corner on the map's yellow outline.",bg_map_4:"And the second corner on the outline \u2013 the picture is turned, scaled and moved to fit.",thumbs_fold:"Fold the floor pictures into buttons",thumbs_show:"Show the floor pictures again",media_play_head:"Play",own_action_navigate:"Open a path",own_action_more_info:"Entity details",own_action_service:"Call a service",own_action_fire_dom_event:"fire-dom-event (browser_mod)",own_target_navigate:"Path",own_target_more_info:"Entity",own_target_service:"Service (domain.service)",panel_no_area:"This room is not linked to an area. You can link it in the editor.",panel_empty:"No devices of this room are in the plan. In the editor, place devices or pick them for the room panel with \u2606.",close:"Close",walk_start:"Walk through the house",walk_title:"Walk",walk_end:"End",walk_hint:"Drag: look around \xB7 tap the floor: walk there \xB7 W A S D / arrow keys or the stick: walk \xB7 Esc: end",card_next:"next step \u2026",card_step_hole:"Through a hole",card_step_fit:"Put in",card_step_end:"Or to its end",card_lay:"Lay it",card_hole_out:"outwards",card_hole_in:"inwards",card_to:"Connect to",card_through:"Through (in order, if needed)",card_group_pool:"At the pool",card_group_tech:"Equipment",card_group_joints:"T- and Y-pieces",card_group_holes:"Holes",card_open:"Connections",card_open_other:"Open this part's card",card_port:"Connection",card_via:"through",card_reroute:"Lay anew",card_disconnect:"Disconnect",card_with:"connect to \u2026",card_connect:"Connect",card_connect_with:"Connect to \u2026",card_status:"{a} of {b} connected",card_show_plan:"Show in the plan",card_show_wall:"Show in the wall view",port_suction:"suction side",port_pressure:"pressure side",port_pump:"from the pump",port_return:"return",port_waste:"waste",port_in:"in",port_out:"out",port_out1:"out 1",port_out2:"out 2",port_used:"in use",joint_tee:"T-piece {n}",joint_y:"Y-piece {n}",joint_wall:"Hole {n} (wall)",joint_floor:"Hole {n} (floor)",wall_kit_hole_wall:"Hole in the wall",wall_kit_hole_floor:"Hole in the floor",wall_kit_tee:"T-piece",wall_kit_y:"Y-piece",valve_top6:"Six-way valve on top",valve_side6:"Six-way valve at the side",valve_four:"Four-way valve",conn_add:"Add a pipe",conn_from:"From",conn_via:"Through (in order)",conn_add_via:"+ hole, ball valve, sight glass \u2026",conn_to:"To",conn_and:"And to (a second end, with a T-piece before)",conn_choose:"choose \u2026",conn_create:"Lay it",conn_hint:"The way is laid by itself \u2013 inside from connection to connection, outside at right angles under the ground. Fine-tune it in the wall view and the plan.",brightness:"Brightness",color_temp:"Colour temperature",color:"Colour",position:"Position",cover_open:"Open",cover_stop:"Stop",cover_tilt:"Slats",cover_tilt_open:"Slats open",cover_tilt_close:"Slats closed",cover_close:"Close",target_temp:"Target",current_temp:"Current",temp_down:"Cooler",temp_up:"Warmer",volume:"Volume",play_pause:"Play/pause",previous:"Previous",next:"Next",run:"Run",details:"Details",hold_hint:"Tap toggles \xB7 long press opens details",qm_off:"Off",find:"Search",find_placeholder:"Where is \u2026? Device or room",find_none:"Nothing found",swipe_off:"Off",card_section_view:"View",card_size:"Size",card_size_fixed:"Fixed height",card_size_fill:"Fill the screen",card_fill_hint:"Works best in a dashboard view of the type \u201CPanel (single card)\u201D \u2013 the card then takes all the space.",card_controls:"Switches in the card",card_floor_thumbs:"Floors as miniatures",card_floor_thumbs_hint:"Small pictures of the floors at the side \u2013 tap one to switch",card_floor_thumbs_hint_start:"The chosen floor is then where the card starts \u2013 the pictures at the side switch to the others",card_room_names:"Show room names",card_surroundings:"Show the surroundings from the map",card_surroundings_hint:"Off: this card shows the house without the neighbours' houses, streets and trees \u2013 calmer on a small screen and lighter for weak devices.",card_section_kiosk:"Wall tablet (kiosk)",card_section_features:"Features",card_weather_plan:"as set in the plan",card_pro_hint:"Motion trail and weather can be switched on here.",card_idle_return:"Back to the start view after",card_idle_off:"Never",card_idle_min:"{n} min without a touch",card_idle_hint:"After the wait the card closes the room and shows the start view again.",card_night:"Night dimming",card_night_off:"Off",card_night_sun:"By the sun",card_night_time:"Time range",card_night_range:"Time range (e.g. 22:00-06:00)",card_idle_orbit:"Camera turn as screensaver",card_idle_orbit_hint:"After the return the view turns slowly until someone touches the tablet",card_dashboard:"Button to a dashboard (path)",card_dashboard_label:"Label of the button",card_dashboard_hint:"A button at the top right of the card opens the dashboard or view with this path, e.g. /lovelace/home or /dashboard-house/0. Without a label it shows \u2302.",card_alerts:"Show warnings",card_alerts_hint:"Smoke, gas, CO, water, alarm panel and windows open in the rain: the room pulses, a note appears at the top",card_alert_jump:"Jump to the room of a new warning",card_alert_jump_hint:"The view switches to the floor and room of the warning by itself",director:"Live director",director_motion_off:"Off",director_motion_person:"People only",director_motion_all:"Any motion",voice:"Voice control",aliases:"Further names for the voice",voice_showing:"Showing {name}.",screen_name:"Screen name (for Assist)",screen_name_placeholder:"e.g. Kitchen",screen_name_hint:'Asking Assist ("Show the living room") or an automation calling the service homeplan3d.ask reaches every open NeonPlan view. When the service names a screen, only the view with that name reacts.',card_voice_area:'Room for "here"',card_voice_area_none:"None (the device's setting)",card_voice_area_hint:'When the tablet with this dashboard hangs in a room, sentences without a room name ("Lights on", "Turn off the lights here") apply to this area. Without a choice, the room set on the device itself counts.',voice_button:"Speak",voice_listen:"Listening \u2026",voice_none:"Nothing understood",voice_silent:"The microphone gives only silence. Usually another app holds it \u2013 in Fully Kiosk switch off the acoustic motion detection (Motion Detection \u2192 Acoustic Detection) and reload.",voice_no_pipeline:"No speech to text set up in Assist (Settings \u2192 Voice assistants).",voice_denied:"Microphone not allowed \u2013 only over https and with the permission in the browser or in Fully Kiosk.",voice_error:"Voice control: {msg}",card_voice:"Voice control (microphone button)",card_voice_hint:"\u201CShow the living room\u201D shows the room, other sentences go to Assist. Needs https and an allowed microphone",voice_sentences_distinct:'Only distinct ones ("Show \u2026", "Ask the house \u2026", "NeonPlan, \u2026")',voice_sentences_all:"All questions (also takes sentences Home Assistant answers itself)",voice_sentences_off:"None (default \u2013 no sentence file)",backdrop:"Background",backdrop_look:"The look's sky (default)",backdrop_gradient:"Gradient",backdrop_image:"Picture",card_director:"Live director (Camera Cockpit)",card_director_hint:"The card shows by itself what happens. Which events, you choose in the editor under \u201CLive director\u201D.",card_scenes:"Scene buttons in the room",card_scenes_hint:"Scenes and scripts of the area as buttons under the 3D view while a room is selected",card_motion_trail:"Motion trail",card_camera_wall:'"Cameras" button (camera wall)',card_camera_wall_hint:"A button at the bottom of the card opens the camera wall with every live picture (Pro: camera cockpit).",card_motion_trail_hint:"Where motion was reported in the last 30 minutes, with times (motion, presence and camera sensors)",trail_short:"Trail",cameras_short:"Cameras",camera_wall_title:"Camera wall",camera_wall_hint:"Camera wall: every live picture at once; a tap shows one picture big, a red frame shows motion",camera_wall_all:"All cameras",camera_still:"still, refreshed every {s} s",camera_wall_big:"Show the picture big",detect_person:"Person",detect_car:"Vehicle",detect_pet:"Animal",detect_motion:"Motion",weather_short:"Weather",weather_entity:"Weather entity",rain_warning:"Warning: window open while it rains",sun_patches:"Sunlight through the windows",sun_shadow:"Sun arc and house shadow",tap_in_room:"Switch devices only in the opened room",tap_in_room_hint:"In the house and floor views a tap on a device opens its room instead of switching it \u2013 so a tap meant for the floor does not move a blind by accident. In the opened room nothing changes; a long press opens the menu everywhere.",right_click_back:"Right click goes one step back",right_click_back_hint:"A short right click in the 3D view closes the room or goes from the floor back to the house. Off: a right click works like a click.",sun_shadow_hint:`An arc over the house shows the sun's way today with sunrise and sunset, and the house's shadow lies on the ground and moves with the sun. Needs the north direction; on the "Tablet" level only the arc.`,sky:"Real sky",sky_hint:"A sky behind the house that follows the real sun: sunset colours, stars that move through the night and the moon in its real phase. With \u201CWeather outside\u201D clouds drift with the wind. Off with an own background and in the blueprint look; a still picture on the \u201CTablet\u201D level.",flyin:"Fly in from space",flyin_hint:"When the view opens, a neon globe turns to your home and dives in while the camera comes down onto the house. Once per page load; a tap skips it. Not in the editor and not on the \u201CTablet\u201D level.",sun_arc:"Sun arc around",sun_arc_house:"the house",sun_arc_plot:"the whole plot",sun_arc_hint:"Where the sun arc and the compass ring stand: around the house (default) or around everything drawn \u2013 rooms, outdoor areas, fences and free walls.",window_glow:"Windows glow outside at night",window_glow_hint:"When it is dark outside, the light of lit rooms falls out of the windows as a warm glow onto the lawn and terrace in front \u2013 in the room's light colour, fainter behind lowered blinds.",gpu_safe_note:"In this browser the sun arc, the house shadow and the window glow at night are off: the graphics were lost right after the start. The next NeonPlan version tries again.",weather_effect_rain:"Rain",weather_effect_snow:"Snow",weather_effect_fog:"Fog (greys the scene)",weather_effect_clouds:"Clouds dim the sky and the sun",weather_effect_lightning:"Lightning in storms",weather_effect_sky:"Sun and moon in the sky",weather_hint:"Weather outside: rain, snow, fog and clouds from the weather entity, sun and moon from sun.sun",card_weather:"Weather outside",card_weather_hint:"Rain, snow, fog and clouds from the first weather entity (weather_entity picks another); only the clouds on the tablet level",trail_hint:"Motion trail: where motion was reported in the last 30 minutes, with times",alerts:"Warnings",alert_smoke:"Smoke: {name}",alert_gas:"Gas: {name}",alert_co:"Carbon monoxide: {name}",alert_water:"Water: {name}",alert_alarm:"Alarm triggered",alert_alarm_pending:"Alarm pending",alert_window_rain:"Window open in the rain: {name}",alert_power_outage:"Power outage: {name}",alert_contact_unavailable:"Contact unavailable: {name}",alert_short_contact_unavailable:"Contact unavailable",alert_unavailable:"Warn when a window or door contact is unavailable",alert_unavailable_hint:'When a contact has been "unavailable" for 10 minutes (empty battery, out of radio reach), the window looks shut in 3D although nobody knows. Then a warning shows.',alert_names:"Show device names in warnings",alert_names_hint:'On: "Kitchen \xB7 Smoke: Kitchen smoke detector". Off: just "Kitchen \xB7 Smoke" \u2013 shorter on a wall tablet. Without a room the device name stays.',alert_short_smoke:"Smoke",alert_short_gas:"Gas",alert_short_co:"Carbon monoxide",alert_short_water:"Water",alert_short_alarm:"Alarm triggered",alert_short_alarm_pending:"Alarm about to trigger",alert_short_window_rain:"Window open in the rain",alert_short_power_outage:"Power outage",power_outage:"Power outage",room_names_short:"Room names",floor_stack_short_dim:"Dimmed",floor_stack_short_stacked:"Stacked",floor_stack_short_single:"Alone",size_short_w:"W",size_short_d:"D",size_short_h:"H",card_floor_stack:"Floors below",floor_stack_dim:"Dimmed",floor_stack_stacked:"Stacked (the house up to here)",floor_stack_single:"Hidden (only this floor)",card_control_walls:"Tall walls/cut",card_control_floors:"Floors apart",card_control_temperature:"Temperature",card_control_humidity:"Humidity",card_control_co2:"CO\u2082",card_controls_hint:"Tall walls/cut, floors apart and temperature, humidity, CO\u2082 to switch",controls_hide:"Hide the controls \u2013 only the 3D view remains",nav_wrap:"Wrap the bar: every floor and room on several lines",nav_row:"Bar in one line (scrolls sideways)",controls_show:"Show the controls again",card_controls_hidden:"Start with the controls hidden",card_pets:"Show the pets",card_ghost:"Show the Halloween ghost",card_ghost_hint:"Fun pack Halloween: the ghost floats through this card's house too (e.g. switch it off on the wall tablet)",card_pets_hint:"Fun pack Pets: show the animals set up in this card (e.g. switch them off on the wall tablet)",card_controls_hidden_hint:"Only the 3D view; an eye at the bottom left brings bars, values and switches back",card_controls_hide_after:"Hide the controls after",card_hide_after_s:"{n} s without a touch",card_fullscreen_button:"Full screen button",card_fullscreen_button_hint:"Hides the dashboard around the card (e.g. on a wall tablet)",fullscreen:"Full screen",fullscreen_exit:"Exit full screen",card_section_show:"Show",card_floor:"Floor",card_floor_house:"Whole house (tap a floor to open it)",card_height:"Height (pixels)",card_walls:"Walls",card_quality_hint:"\u201CTablet\u201D is the lightest setting \u2013 ideal for Fire tablets and other wall tablets.",card_flows_switch:"Switch in the card",card_flows_on:"Always on",card_flows_off:"Always off",holos:"Holograms",holos_hint:"Show or hide the holograms of the plant and the devices",card_energy:"Show energy values at the top (Energy Pro)",card_room_panel:"Room details on tap",card_room_panel_hint:"The room's lights, blinds and cameras in a side panel",card_explode:"Pull floors apart in the house view",card_roof:"Show the roof",card_roof_hint:"Off: the house shows without its roof, as if it had none \u2013 the rooms lie open (solar fields on the roof go with it)",card_roof_fade:"Fade the roof out while zooming in",card_roof_fade_hint:"Off: the roof stays on the house even when the camera comes close.",card_templates:"Card templates",card_templates_intro:"Set up a dashboard card here once, e.g. \u201CKitchen Fire tablet\u201D. On the tablet you only pick the template in the card dialog. When you change it here, every tablet with this template follows by itself.",card_templates_empty:"No template yet. Create the first one with \u201C+ New template\u201D.",card_templates_no_editor:"The card editor could not be loaded. Reload the page (Ctrl+F5).",card_template_new:"New template",card_template_new_name:"New template",card_template_copy_name:"{name} (copy)",card_template_delete_ask:"Delete the template \u201C{name}\u201D? Cards using it then carry on with their own settings.",card_template_reloaded:"Reload sent: the open screens reload within the next seconds.",card_template_reload_failed:"Reload failed. Does NeonPlan in Home Assistant run this version yet (restart after an update)?",card_template_reload_all:"Reload all screens",card_template_reload_hint:"Reloads every open NeonPlan view, e.g. after an update. In automations: the action \u201Chomeplan3d.reload_screens\u201D.",card_template_name:"Name",card_template_duplicate:"Duplicate",card_template_preview:"Preview",card_template_preview_off:"Preview off",card_template_preview_on:"Show preview",card_template_where:"Where does the tablet hang?",card_template_where_hint:"The room for \u201Chere\u201D: \u201CTurn on the lights here\u201D then applies to this area, even when the card always shows the ground floor.",card_template_reloading:"Reloading \u2026 (a few seconds)",screen_reloading:"Reloading \u2026",card_template_open:"Edit in the NeonPlan editor",card_template_make:"Create a template in the NeonPlan editor",card_template_screen:"Screen",card_template_screen_tablet:"Tablet 10\u2033 landscape (Fire HD 10)",card_template_screen_small:"Tablet 7\u2033 landscape (Fire 7)",card_template_screen_upright:"Tablet upright",card_template_screen_phone:"Phone",card_tab_for:"General",card_templates_screens:"Screens",card_templates_phones:"Phones",card_templates_none:"None yet",card_template_use_title:"How to use the template on a dashboard",nav_lights:"Lights",nav_climate:"Heating",nav_page:"Page",nav_all_on:"All on",nav_all_off:"All off",nav_dev_on:"On",nav_dev_off:"Off",card_phone_place:"Own place {n}",card_phone_place_none:"None",card_phone_place_lights:"Lights \u2013 all lamps by floor",card_phone_place_climate:"Heating \u2013 all thermostats by floor",card_phone_place_action:"Run a scene or script",card_phone_place_link:"Open a dashboard page",card_phone_place_name:"Name in the bar (empty: automatic)",card_phone_place_icon:"Symbol (an emoji, empty: automatic)",card_phone_place_entity:"Scene or script",card_phone_place_path:"Path inside Home Assistant",card_phone_place_hint:'Up to two places of your own stand in the bar before "More". A place with no matching devices in the house stays away.',card_for:"What is the card for?",card_for_large:"Tablet or large screen",card_for_phone:"Phone",card_for_large_hint:"The house large in the picture, with the switches, room bar and floor pictures you choose \u2013 for a wall tablet, a PC or a TV.",card_for_phone_hint:"The card fills the screen and gets a bar at the bottom for the thumb: Now, Rooms, Blinds, More. The card's own switches, room bar and floor pictures make way. Best on a dashboard view of its own.",card_section_phone:"The bar on the phone",card_phone_rooms:"Rooms",card_phone_rooms_hint:"The rooms by floor as tiles with lights, open windows and music; a tap jumps into the room.",card_phone_covers:"Blinds",card_phone_covers_hint:'All blinds of the house on one page, with "All up" and "All down".',card_phone_favorites:"Favourites on top of the list",card_phone_favorites_hint:`The house's favourites as buttons above "What's going on?".`,card_phone_solo_hint:'A room you jump into stands alone in the picture. Each device can change this for itself under "More".',card_phone_start_now:"Start with the list",card_phone_start_now_hint:`The card opens with "What's going on?" instead of the house.`,card_template_new_large:"For a tablet / large screen",card_template_new_phone:"For a phone",card_template_new_name_phone:"Phone",card_template_preview_look:"Turn, zoom and open rooms as on the card. The preview switches nothing.",card_template_where_other:"Other areas",card_template_voice_off:"The microphone button is off in this template. Without it the tablet does not listen.",card_template_voice_on:"Turn on the microphone button",card_template_own:"This card still has old settings that no longer apply with the template: {list}.",card_template_own_clear:"Tidy up (keep only the template)",card_template_mode:"Changes:",card_template_live:"Straight to the tablets",card_template_manual:"Send with a button",card_template_pending:"Not sent yet: the tablets show the old state, the preview the new one.",card_template_publish:"Send to the tablets",card_template_discard:"Discard",card_template_published:"Sent: the tablets show the new state now.",card_template_preview_big:"Large",card_template_preview_small:"Small",card_template_use:"How to use it: add the NeonPlan card on the tablet and pick the template at the top, or in YAML:",card_template_copy:"Copy",card_template_copied:"Copied.",card_template_reload:"Reload screens with this template",card_template:"Template",card_template_none:"None \u2013 set it up here",card_template_hint:"Card templates are made in the NeonPlan editor under \u2699 Settings \u2192 Card templates. Then you only pick one here.",card_template_on:"This card follows its template. Change it in the NeonPlan editor under \u2699 Settings \u2192 Card templates; every tablet takes it over by itself.",card_template_missing:"The card template \u201C{name}\u201D is no longer in the plan. The card uses its own settings.",card_plain:"Floor plan only (no furniture)",room_bar:"Room bar",room_bar_hint:"A card per room at the bottom: temperature, open windows, what plays and a light switch. A tap flies into the room. The top then keeps only the floors; the eye leaves the bar in place.",room_bar_none:"No room bar",room_bar_rooms:"Room bar",room_bar_all:"+ favourites",room_bar_hide:"Fold the room bar away",room_bar_on:"On",room_bar_off:"Off",room_bar_light:"Light",room_bar_activate:"Activate",room_bar_lights:"{n} on",room_bar_lights_off:"Switch the room's lights off",room_bar_open:"open",room_bar_playing:"playing",card_room_bar:"Room bar at the bottom",card_room_bar_favorites:"Favourites in the room bar",card_room_bar_favorites_hint:"Scenes, scripts and switches from the favourites (Settings \u2192 Favourites) at the front of the bar.",show_if:"Only show while \u2026",card_stats:"Performance display (frames per second)",card_stats_hint:"To check how smoothly the card runs on the device",packs:"Furniture packs",lib_badge_light:"Lamp: links to a light and switches in 3D",lib_badge_electric:"Electric: links to an entity and a power sensor (switching, pictures, consumption)",lib_badge_hint:"Items with a symbol link to entities: lamps switch, screens show pictures, appliances show their consumption.",pro_feature_camera_cockpit:"Camera cockpit: look through the camera, motion trail, camera wall and detection pins (person, vehicle, animal)",pro_name_camera_cockpit:"Camera cockpit",pro_name_weather:"Weather outside",pro_name_screens:"Live screens",ext_tab:"Extensions",pet_kind_cat:"\u{1F431} Cat",pet_kind_dog:"\u{1F436} Dog",pet_kind_rabbit:"\u{1F430} Rabbit",pet_fur_orange:"Ginger",pet_fur_tabby:"Tabby",pet_fur_black:"Black",pet_fur_white:"White",pet_fur_grey:"Grey",pet_fur_brown:"Brown",pet_fur_calico:"Calico",pet_fur_golden:"Golden",pet_fur_cream:"Cream",pet_breed_dachshund:"Dachshund",pet_breed_pug:"Pug",pet_breed_terrier:"Terrier",pet_breed_labrador:"Labrador",pet_breed_shepherd:"Shepherd",pet_floor_auto:"Ground floor",manual:"Manual",pro_feature_weather:"Weather outside: rain, snow, clouds, sun and moon",pro_feature_screens:"Live screens: the media player's app colour and artwork, picture rules, camera live pictures on screens",pro_feature_energy_pro:"Energy Pro: power-flow lines through the house, living solar modules, glass holograms for the plant and for devices, today's gas and water use \u2013 heat follows as an update",pro_name_sound:"Sound & Cinema",pro_feature_sound:"Sound & Cinema: speakers show cover, title and volume as a glass card, sound rings around playing speakers, multiroom groups as lines, a quick menu with play, pause, track change and volume",pro_feature_auto_pro:'Car Pro: the car in its parking spot shows charge, range, charging, lock and climate from its integration \u2013 a light band in the charge colour, a pin with percent and kilometres, a quick menu with lock, climate and charging, "away" with its location',pro_name_time_travel:"Time travel",pro_name_pool:"Pool Pro",pro_feature_pool:"Pool Pro (module): the water glows in the colour of the pool light and moves while the filter pump runs; the glass card shows water temperature, heat pump with target, pH, chlorine/redox and salt with a traffic light; the cover slides over the water; warnings for pH, chlorine, salt and frost; the pool plant sets itself up at a tap and the water flows visibly through the pipes",pool_pump:"Filter pump",pool_ph:"pH value",pool_shape:"Shape",pool_shape_rect:"Rectangular",pool_shape_round:"Round",pool_shape_oval:"Oval",pool_shape_free:"Free",hint_pool:"Choose a shape and draw the pool \xB7 tap a pool to select it",pool_port_skimmer:"Skimmer",pool_port_drain:"Bottom drain",pool_port_inlet:"Inlet",pool_port_waste:"Waste drain",furn_pool_pump:"Filter pump",furn_pool_filter:"Sand filter",furn_pool_heat_pump:"Heat pump",furn_pool_dosing:"Dosing unit",furn_pool_valve:"Ball valve",valve_filter:"Filter",valve_backwash:"Backwash",valve_rinse:"Rinse",valve_waste:"Waste",valve_recirculate:"Recirculate",valve_closed:"Closed",pro_feature_time_travel:"Time travel: a time slider replays up to 7 days in the house \u2013 lights, doors, windows, blinds, motion, heating, weather and the sun, with event markers. View only, nothing is switched",tt_chip:"Time travel",tt_hint:"Replay up to 7 days in the house (view only, nothing is switched)",tt_badge:"TIME TRAVEL",tt_live:"Live",tt_live_hint:"Back to the present",tt_play:"Play",tt_pause:"Pause",tt_prev:"Previous event",tt_next:"Next event",tt_speed:"Speed: 1 hour in {s}",tt_now:"now",tt_ago:"{d} ago",tt_since:"since {time}",tt_loading:"Loading history \u2026",tt_error:"History not loaded: {error}",tt_retry:"Retry",tt_no_recorder:"Without Home Assistant's recorder there is no history.",tt_restart:"Please restart Home Assistant \u2013 only then does it know time travel.",tt_locked:"Time travel is not available right now.",tt_readonly:"Time travel: view only \u2013 nothing is switched",tt_ev_door:"{name} opened",tt_ev_garage:"{name} opened",tt_ev_lock:"{name} unlocked",tt_ev_alarm:"Alarm: {name}",tt_ev_smoke:"Smoke: {name}",tt_ev_outage:"Power outage",tt_ev_camera:"Camera detects motion: {name}",tt_ev_gas:"Gas: {name}",tt_ev_co:"Carbon monoxide: {name}",tt_ev_water:"Water: {name}",tt_ev_rain:"Window open in the rain: {name}",tt_ev_motion:"Motion at night: {name}",tt_ev_washer:"{name} done",tt_ev_robot_start:"{name} starts",tt_ev_robot_done:"{name} done",card_time_travel:'"Time travel" button',card_time_travel_hint:"A button at the bottom of the card replays the last hours and days (Pro: time travel).",card_room:"Start room",card_room_none:"None (floor or house)",card_walk:"Allow the walk",card_walk_hint:"The button for the walk through the house at eye height",card_tt_range:"Time travel starts",card_tt_range_24h:"24 hours ago",card_tt_range_7d:"a week ago",card_tt_speed:"Replay speed",card_tt_speed_day:"1 day in 6 s",car_charging:"Charging (power, state or switch)",car_climate:"Climate / preheating",car_away:"away",car_charging_short:"charging",car_lock_btn:"Lock",car_unlock_btn:"Unlock",car_unlock_confirm:"Really unlock the car?",car_climate_on:"Climate on",car_climate_off:"Climate off",car_charge_start:"Start charging",car_charge_stop:"Stop charging",car_no_controls:"No switchable entities found on the car (lock, climate, charge switch).",holo_media_playing:"playing",holo_media_paused:"paused",pack_missing_item:"Furniture of a removed pack",pack_error_not_a_pack:"This is not a furniture pack file.",pack_error_invalid_content:"The pack contains invalid furniture: {detail}",pack_error_too_large:"The file is too large.",pack_error_needs_update:"This add-on needs a newer version of HomePlan 3D. Please update first (Settings \u203A System \u203A Updates), restart Home Assistant, then install again.",hint_furniture:"Tap a room, then pick an item on the right \xB7 drag items, resize them by their corners",flows:"Power flow",flows_hint:"Show or hide glowing lines from the meter to the consumers",holo_title:"Solar & Energy",holo_live:"live",holo_pv_now:"PV now",holo_today:"Today",holo_peak:"Peak",holo_battery:"Battery",holo_grid:"Grid",holo_house:"House",holo_wallbox:"Wallbox",holo_autarky:"Self-sufficiency now",holo_house_now:"House now",furn_name:"Name (optional)",furn_mirror:"Mirror",furn_mirror_hint:"Swap left and right \u2013 the L-sofa the other way round, the cabinet with its door on the other side, the kitchen run mirrored.",furn_plant_card:"Show the plant card (hologram)",furn_plant_card_hint:"Energy Pro: every plant (an inverter with fields of its own) gets a glass card over its field \u2013 power, day curve, battery. Switch it off for this plant here.",furn_cable_to_grid:"Cable ends at the grid point",furn_cable_to_grid_hint:"Energy Pro: this inverter's cable runs to the grid point instead of the meter \u2013 for instance when the inverter and the grid connection are far from the house board.",flow_on:"on",flow_off:"off",hint_opening:"Tap a wall to add a door or window \u2013 choose its kind on the right afterwards",preset_door:"Door",preset_door_double:"Double door",preset_window:"Window",preset_window_double:"Double window",preset_terrace:"Terrace door",preset_terrace_double:"French doors",preset_garage:"Garage door",preset_front:"Front door",opening_style:"Style",sidelight_hinge:"Sidelight on the hinge side",sidelight_width:"Sidelight width (m)",style_auto:"Automatic ({style})",style_interior:"Room door",style_front:"Front door",style_front_glass:"Front door with glass",style_sidelight:"Front door with sidelight",style_sidelights:"Front door with two sidelights",style_glass:"Glass door",style_sliding:"Sliding door",style_passage:"Opening (no door)",style_standard:"Standard",style_bars:"With glazing bars",style_glass_wall:"Glass wall (fixed)",preset_glass_wall:"Glass wall",style_slide:"Sliding (one pane slides in front of the fixed one)",preset_terrace_slide:"Lift-and-slide door",preset_window_slide:"Sliding window",hint_measure:"Tap the starting point, then type the wall lengths with their direction on the right",dir_up:"Up",dir_down:"Down",dir_left:"Left",dir_right:"Right",hint_outdoor:"Drag to draw an outdoor area (lawn, terrace, pool \u2026)",outdoor_draw_type:"Draw:",outdoor_draw_type_hint:"What you draw next: lawn, terrace, path, pool \u2026 The type can still be changed in the form afterwards.",outdoor:"Outdoor area",out_lawn:"Lawn",out_terrace:"Terrace",out_path:"Path",out_driveway:"Driveway",out_bed:"Flower bed",out_hedge:"Hedge",out_fence:"Fence",out_wild:"Wild patch",out_pergola:"Pergola / frame",out_balcony:"Balcony",gate_kind_swing:"Garden gate (one leaf)",gate_kind_double:"Double gate (two leaves)",gate_kind_slide:"Sliding gate",slope_x:"right (+X)",slope_nx:"left (\u2212X)",slope_z:"down (+Z)",slope_nz:"up (\u2212Z)",roof:"Roof",roof_none:"No roof",roof_flat:"Flat roof",roof_gable:"Gable roof",roof_custom:"Roof sections (custom)",roof_sections:"Roof sections",roof_sections_hint:"Each roof section covers a rectangle of the house, e.g. the house, the barn or an extension \u2013 each with its own shape, ridge direction, eave height and pitch. Drag in the plan to draw a new one; tap selects it, dragging moves it, the corners resize it.",roof_sections_start:"Create roof sections from the rooms",roof_sections_regen:"Create again from the rooms",roof_sections_off:"Back to one roof",roof_regen_confirm:"Replace all roof sections with a new proposal from the rooms?",roof_section:"Roof section",roof_section_hint:"Heights count from the ground. A side with a lower eave reaches further down (catslide); pent roofs rise from the first side.",roof_shape_gable:"Gable",roof_shape_hip:"Hip",roof_shape_pent:"Pent",roof_shape_flat:"Flat",roof_shape_halfhip:"Half-hip",roof_shape_pyramid:"Pyramid",roof_shape_mansard:"Mansard",roof_shape_parapet:"Parapet",roof_shape:"Shape",roof_axis_x:"Ridge \u2194",roof_axis_z:"Ridge \u2195",roof_eave:"Eave (m)",roof_pitch_short:"Pitch (\xB0)",roof_pitch_upper:"Upper roof pitch (\xB0)",roof_height:"Height (m)",roof_base:"Top of walls (m)",roof_on_floor:"Sits on floor",roof_on_floor_hint:"Puts the section on this floor's wall tops; base and eaves move along. In the 3D view the roof belongs to this floor.",roof_base_hint:"Below the ceiling height of the floor underneath, that floor's walls end under the roof: knee walls at the eaves, gables up to the ridge, inner walls cut by the slope. Dashed lines in the plan show where 1.5 m and 2 m of headroom remain.",roof_ridge_height:"Ridge height",roof_side_top:"top",roof_side_bottom:"bottom",roof_side_left:"left",roof_side_right:"right",roof_end:"End",roof_end_auto:"as the shape",roof_end_gable:"Gable",roof_end_hint:"How the ridge ends at this end: a gable (an upright wall), a hip or a half-hip \u2013 a hip at one end only, for example.",roof_swap:"Swap sides",roof_turn:"Turn",roof_turn_hint:"Turns this roof part in the plan (clockwise), e.g. for a wing at an angle. Dormers and cross gables on it turn along. 0\xB0 = as before.",roof_open:"Canopy (posts instead of walls, see-through)",roof_open_short:"Canopy",roof_dormer:"Dormer",roof_dormer_hint:"A dormer on this side of the roof: 2 m wide, its front at the eave wall, eaves 1.4 m above the roof's eave, gable roof. Then move it and change its width and heights like any section; the main slope opens under it and the attic wall rises up to the dormer \u2013 a window fits there.",roof_outline:"Take the floor's outline",roof_outline_hint:"A flat roof as a free shape: takes the outline of the shown floor's rooms (L- or Z-shaped too) as one surface without seams. The corners can be dragged afterwards.",roof_points_hint:"Free shape: drag the corners in the plan. Back to the rectangle drops the shape.",roof_rect:"Back to the rectangle",roof_open_hint:"For a terrace roof or a carport: posts and beams carry the roof instead of walls, and it is see-through. Where the canopy meets the house wall, it rests on the wall.",roof_swap_hint:"Turns the roof round: the two sides swap eave and pitch, a pent roof rises the other way.",roof_pitch:"Roof pitch (\xB0)",roof_overhang:"Roof overhang (m)",roof_overhang_sides:"Overhang per side",roof_overhang_sides_hint:"Set the roof overhang for each side yourself. Off: automatic \u2013 no overhang where the section meets a taller part of the house.",roof_ridge:"Ridge",roof_ridge_long:"Along the long side",roof_ridge_short:"Along the short side (e.g. terraced house)",device:"Device",lamp_mount:"Lamp",lamp_ceiling:"Ceiling light",lamp_floor:"Floor lamp",lamp_table:"Table lamp",lamp_wall:"Wall light",marker_height:"Marker height (m)",height_auto:"Automatic height",panel_more:"More devices of the area ({n})",panel_less:"Show less",fps:"FPS",controls_side:"Where the floor pictures, star, search and eye sit",controls_left:"Controls on the left",controls_right:"Controls on the right",keep_view:"Keep view",angle_lock:"3D lock",angle_lock_hint:"The angle stays fixed: a drag moves the view, zooming still works \u2013 nobody turns the house by accident.",keep_view_hint:"Switching between the house and the floors keeps the camera where it is \u2013 only its height follows.",fps_title:"Performance display (frames per second)",hint_garage:"Tap a wall to add a garage door",opening_garage:"Garage door",hint_door:"Tap a wall to add a door",hint_window:"Tap a wall to add a window",opening_door:"Door",opening_window:"Window",opening_type:"Type",opening_position:"Centre from corner (m)",sill:"Sill height (m)",surround_err_busy:"The map servers are busy right now. Please try again in a few minutes.",surround_err_empty:"The map has no houses or streets for this place yet.",sill_board_auto:"automatic",sill_board_none:"none",sill_board_inside:"inside only",sill_board_outside:"outside only",opening_height:"Height (m)",blind_side:"Blind sits",sensor_kind_contact:"Window contact (open/closed)",sensor_kind_handle:"Handle sensor (open/tilted/closed)",sensor_kind_contact_tilt:"Contact + tilt sensor",handle_main:"Handle sensor main leaf",entity_auto:"Automatic ({name})",opening_hint:`Sensor type: window contact (reports open/closed), handle sensor (reports open, tilted and closed \u2013 e.g. a Homematic window handle) or contact + tilt sensor (a second sensor that only reports tilted). Automatic uses the blinds and contacts of the room's area. Position sensor: an entity reporting the blind's position while it moves (e.g. a Homematic "level", 0\u2013100 % or 0\u20131, open = high) \u2013 the blind then moves live in 3D.`,furniture:"Furniture",lib_room_living:"Living",lib_room_dining:"Dining",lib_room_kitchen:"Kitchen",lib_room_bedroom:"Bedroom",lib_room_kids:"Kids",lib_room_bath:"Bathroom",lib_room_office:"Office",lib_room_hall:"Hall",lib_room_utility:"Utility",lib_room_garage:"Garage",lib_room_garden:"Garden",lib_room_hobby:"Hobby & fitness",lib_kind_mine:"My furniture",lib_kind_sofa:"Sofas",lib_kind_seating:"Seating",lib_kind_table:"Tables",lib_kind_storage:"Cabinets & shelves",lib_kind_bed:"Beds",lib_kind_kitchen:"Kitchen",lib_kind_appliance:"Appliances",lib_kind_bath:"Bathroom",lib_kind_lamp:"Lights",lib_kind_media:"TV & audio",lib_kind_office:"Office",lib_kind_tech:"Tech & smart home",lib_kind_heating:"Heating & climate",lib_kind_energy:"Energy",lib_kind_household:"Household",lib_kind_deco:"Decoration",lib_kind_plant:"Plants",lib_kind_outdoor:"Garden & outdoors",lib_kind_kids:"Kids",lib_kind_sport:"Fitness",lib_kind_pets:"Pets",lib_kind_vehicle:"Vehicles",lib_kind_stairs:"Stairs & railings",lib_kind_architecture:"Architecture",rotation:"Rotation (\xB0)",furn_sofa:"Sofa",furn_sofa_l:"Corner sofa (L-shaped)",furn_sofa_u:"U-shaped sofa",furn_armchair:"Armchair",furn_table:"Table",furn_chair:"Chair",furn_bed:"Bed",furn_nightstand:"Nightstand",furn_wardrobe:"Wardrobe",furn_shelf:"Shelf",furn_kitchen:"Kitchen unit",furn_worktop:"Worktop",furn_fridge:"Fridge",furn_fridge_smart:"Smart fridge (side by side)",furn_door_left:"Door sensor left (freezer side)",furn_door_right:"Door sensor right (fridge side)",furn_stove:"Stove",furn_sink:"Sink",furn_bathtub:"Bathtub",furn_shower:"Shower",furn_wc:"WC",furn_washbasin:"Washbasin",furn_desk:"Desk",furn_tv_board:"TV board",furn_plant:"Plant",furn_rug:"Rug",furn_stairs:"Stairs",furn_stairs_u:"U-stair with landing",furn_stairwell:"Floor opening",hint_wall:"Drag to draw a single wall (partition, half wall) \xB7 Shift keeps it straight \xB7 Alt without snapping",wall_heights:"Wall heights",style_group_custom:"Own styles",style_new:"Make an own style from it",style_own_suffix:"(own)",style_delete:"Delete style",style_name:"Name",style_builtin_hint:"A ready style. To adjust it, \u201CMake an own style from it\u201D \u2013 then every setting is there, and your style is in every style list.",style_show_beside:"Show in \u201C3D beside\u201D",style_natural:"Real materials (wood, tiles, wall colours)",style_dark:"Dark style \u2013 lines glow",style_line:"Lines",style_surface_dark:"Surfaces dark",style_surface_light:"Surfaces light",style_hue:"Share of colour",style_lift:"Base brightness",style_contrast:"Contrast",style_signal:"Active devices in colour",style_sun:"Light by direction",style_ao:"Room corners",style_shadows:"Contact shadows under furniture",style_floors:"Floor structure",style_cut:"Dark cut edges",style_dim:"Evening mood",style_bg_top:"Background top",style_bg_bottom:"Background bottom",style_times:"Times of day (house plan)",wall_exterior_short:"exterior wall",hint_hole:"Drag to draw a floor opening (stairwell, gallery)",hint_roof:"Drag to draw a roof section \xB7 tap selects \xB7 drag moves \xB7 corners resize",hint_energy:"Tap a solar field to select it \xB7 drag to move it, also onto another roof face \xB7 new fields with + Solar field on the right",furn_parking:"Parking spot",furn_group_vehicles:"Parking",furn_lamp_ceiling:"Ceiling light",furn_lamp_downlight:"Downlight",furn_lamp_spot:"Surface spot",furn_lamp_panel:"LED panel",furn_lamp_uplight:"Floor uplight",furn_lamp_bollard:"Path light",furn_lamp_garden:"Garden spot",furn_radiator:"Radiator",furn_robot_vacuum:"Robot vacuum",furn_entity_vacuum:"Robot vacuum",furn_robot_room:"Current room (sensor)",furn_lamp_pendant:"Pendant light",furn_lamp_floor:"Floor lamp",furn_lamp_table:"Table lamp",furn_lamp_wall:"Wall light",furn_led_strip:"LED strip",furn_group_lights:"Lights",furn_entity_light:"Light or switch",furn_color_entity:"Colour and brightness from (optional)",furn_color_entity_hint:"For lights that a relay (Shelly, switch actuator) turns on and off while the bulb itself knows its colour and brightness: on/off comes from the switch above, colour and brightness from this entity.",furn_entity_climate:"Heating (thermostat)",lamp_hint:"Tap the lamp in 3D to switch it, long press for the quick menu. Switches work too (e.g. a relay for the ceiling light) \u2013 the lamp shines while it is on. Table lamps stand on the furniture below them.",lamp_hint_pendant:"Height = drop below the ceiling. Tap in 3D to switch, long press for details.",theme:"Look",version_hint:"Installed version of HomePlan 3D \u2013 the frontend; the integration in Home Assistant reports {backend}",accent:"Accent colour",accent_hint:"An accent colour of your own: lines and glowing edges in the neon look, buttons and pins \u2013 \u21BA brings the neon cyan back",accent_reset:"Back to cyan",theme_neon:"Neon",theme_blueprint:"Blueprint",theme_day:"Day",theme_auto:"Auto (Day/Neon by the sun)",style:"Style",style_neon:"Neon",style_blueprint:"Blueprint",style_day:"Day",style_focus:"Night / Focus",style_synth:"Synthwave",style_cozy:"Homely",style_evening:"Homely evening",style_winter:"Winter evening",style_model:"Architect's model",style_pastel:"Pastel",style_warm:"Warm / Wood & paper",style_house:"House plan (day / evening / night)",style_group_neon:"Neon & classic",style_group_homely:"Homely \u2013 real materials",style_group_designed:"Designed",style_group_auto:"Automatic",style_set:"Style \u201C{name}\u201D is on.",style_reset:"Style back to the setting.",style_none:"\u2013 none \u2013",style_day_label:"By day",style_evening_label:"In the evening",style_night_label:"At night",style_switch:"Switch",style_switch_sun:"by the sun",style_switch_time:"by the clock",style_morning_at:"Day from",style_evening_at:"Evening from",style_night_at:"Night from",style_switch_hint:"By the sun: day while the sun is up, then evening until \u201CNight from\u201D. By the clock: the three times.",style_entity:"Style from a helper entity",style_entity_hint:"An input_select or input_text whose state names a style (e.g. \u201CHomely\u201D). While it names one, that style applies \u2013 automations can switch it.",theme_evening:"Style in the evening",theme_night:"Style at night",theme_schedule_hint:"Empty = the same style all day. It switches as set in the house plan (by the sun or the clock).",persons:"People",locate:"Locating",persons_figure:"Figure",persons_pin:"Pin",persons_off:"off",furnish:"Furnish",mount_height:"Height above the floor (m)",size_w:"Width (m)",size_d:"Depth (m)",size_h:"Height (m)",furnish_hint:"Drag furniture, lamps and devices \xB7 furniture snaps to walls \xB7 tap one to turn it, set its height and mount",done:"Done",heatmap:"Heatmap",heat_off:"Normal",heat_short_temperature:"Temp.",heat_short_humidity:"Humidity",heat_short_co2:"CO\u2082",heat_short_values:"Values",heat_temperature:"Temperature",heat_humidity:"Humidity",heat_co2:"CO\u2082",heat_values:"Values at the room names",heat_none_found:"No matching sensors in the rooms' areas.",markers:"Markers",markers_none:"None",markers_important:"Important",markers_all:"All",markers_room:"In the room",pin_size:"Symbol size",pin_size_small:"Small",pin_size_normal:"Normal",pin_size_large:"Large",furn_stool:"Stool",furn_coffee_table:"Coffee table",furn_tv_wall:"TV (wall)",furn_ac_unit:"Air conditioner (wall)",furn_awning:"Awning",furn_group_outdoor:"Terrace & balcony",bin_out:"Put out (helper)",bin_out_done:"put out \u2713",bin_out_mark:"Mark as put out",bin_next_only:"Label only the next pickup",bin_days:"Show tags only \u2026 days before",hh_service2:"{name}: {what} due",bin_none:"No pickup in sight",hh_title:"Today in the household",heat_sensor:"Heating (sensor)",heat_sensor_hint:'When the thermostat does not say whether it heats (Tuya valves report a "work state"), pick that sensor here: on/opened/heating or an opening above 0 % makes the radiator glow.',door_lock_btn:"Lock",door_unlock_btn:"Unlock",door_lock_confirm:"Really lock {name}?",door_unlock_confirm:"Really unlock {name}?",clock:"Clock",clock_off:"Off",clock_tl:"\u2196 clock",clock_tr:"\u2197 clock",clock_bl:"\u2199 clock",clock_br:"\u2198 clock",hh_left:"{t} left",hh_done:"Done!",hh_finished:"{name} is done",hh_thirsty:"Thirsty",hh_plant:"{name} needs water",hh_service:"{name}: service due",hh_fridge_open:"{name} is open",alert_fridge_door:"Fridge open: {name}",alert_short_fridge_door:"Fridge open",card_household:"Today in the household",card_household_hint:"Household Pro: glass card with bins, post, finished appliances, thirsty plants and service due",furn_waste_bin:"Waste bin",furn_mailbox:"Mailbox",furn_neon_sign:"Neon sign",sign_color:"Colour of the tubes",furn_wifi_ap:"Wi-Fi access point",furn_water_heater:"Water heater",wifi_ap_std:"On the ceiling",wifi_ap_wall:"On the wall",water_heater_std:"Standing tank",water_heater_wall:"Slim tank on the wall",ap_clients:"{n} clients",ap_offline:"Offline",pin_standby:"Standby",furn_lamp_fan:"Ceiling fan with light",furn_wall_switch:"Light switch",furn_wall_socket:"Socket",furn_group_switches:"Home technology",wv_cat_switches:"Switches",furn_group_household:"Household",bin_shape_bin120:"Wheelie bin 120 l",bin_shape_bin240:"Wheelie bin 240 l",bin_shape_bin1100:"Container 1100 l",bin_shape_multi:"Multi-compartment bin",bin_shape_bag:"Bag",bin_shape_caddy:"Caddy / pail",bin_shape_underground:"Underground container",bin_kind:"Waste",bin_kind_rest:"General waste",bin_kind_bio:"Food / organic",bin_kind_paper:"Paper",bin_kind_plastic:"Packaging / plastic",bin_kind_glass:"Glass",bin_kind_garden:"Garden waste",bin_kind_recycling:"Recycling",bin_kind_other:"Other",bin_color:"Colour",bin_lid:"Lid",bin_source:"Waste calendar or sensor",bin_match:"Word in the calendar (empty: by its waste)",bin_today:"Today",bin_tomorrow:"Tomorrow",bin_in_days:"in {n} days",mailbox_shape_wall:"Wall mailbox",mailbox_shape_pole:"Mailbox on a post (with flag)",mailbox_shape_pillar:"Post box with newspaper holder",mailbox_shape_parcel:"Parcel box",mailbox_shape_bank:"Mailbox bank",mailbox_door:"Sensor of the emptying door (optional)",mailbox_post:"Post",pro_feature_household:'Household Pro: bins glow the evening before their pickup (waste calendar or sensor), the mailbox while post is in it, plants when thirsty; washer, dryer and dishwasher show their time left and "Done!"; filters and consumables due glow yellow; open fridge doors warn; glass card "Today in the household"; plus the smart fridge (side-by-side, doors with sensors)',pro_name_frames:"Digital Picture Frames",pro_feature_frames:"Digital Picture Frames: frames on the wall show a slideshow, the calendar, a pin board, lists or a camera picture \u2013 a tap opens it large",curtain_side_both:"both sides",curtain_side_left:"left (seen from the front)",curtain_side_right:"right (seen from the front)",awning_pitch:"Fall (\xB0)",awning_valance:"Valance (fabric edge at the front)",awning_kind_arm:"Folding-arm awning (terrace)",awning_kind_drop:"Drop-arm awning (balcony, window)",awning_kind_vertical:"Vertical screen / ZIP (window, balcony)",awning_kind_pergola:"Pergola / conservatory awning",awning_kind_side:"Side awning (privacy screen)",awning_kind_arm_hint:"The classic over a terrace: folding arms push the fabric out with a slight fall. Depth = projection.",awning_kind_drop_hint:"The arms swing out and down from the wall, the fabric stretches at a slant in front. Depth = arm length, fall = how far the arms go below the horizontal.",awning_kind_vertical_hint:"The fabric runs straight down in side rails to the floor \u2013 in front of a window, a balcony railing or the front of a pergola. Height above the floor = the box's underside.",awning_kind_pergola_hint:"A fixed frame with posts at the front; the fabric runs out on top of its rails. Depth = to the posts, fall = the roof's slope.",awning_kind_side_hint:"A post with the rolled fabric on the left, the fabric pulls out sideways to the right up to the other post. Width = how far it pulls out, height above the floor = the fabric's height.",furn_glow_color:"Fixed colour in 3D",furn_glow_color_hint:"The lamp always glows in this colour in the plan, whatever colour the light reports \u2013 on/off and brightness still come from the light.",furn_only_color:"Glow only while the light shows this colour",furn_only_color_pick:"Colour",furn_only_color_hint:`The lamp only glows while the light shows about this colour \u2013 e.g. yellow for "water" at the washbasin. The same light's other colours stay dark here.`,furn_run_w:"Running from (watts)",furn_run_w_hint:"From how many watts at the power sensor the appliance counts as running and glows (empty: 10 W). For appliances behind a smart plug that draw a few watts on standby, e.g. 100.",furn_sideboard:"Sideboard",furn_table_round:"Round table",furn_bench:"Bench",furn_corner_bench:"Corner bench",furn_bar_stool:"Bar stool",furn_kitchen_wall:"Wall cabinet",furn_kitchen_tall:"Tall unit with oven",furn_island:"Kitchen island",furn_dishwasher:"Dishwasher",furn_bunk_bed:"Bunk bed",furn_dresser:"Chest of drawers",furn_washer:"Washing machine",furn_dryer:"Dryer",furn_office_chair:"Office chair",furn_tall_cabinet:"Tall cabinet",furn_coat_rack:"Coat rack",furn_group_living:"Living",furn_group_dining:"Dining",furn_group_energy:"Energy & solar",wallbox_charging:"charging",wallbox_plugged:"plugged in",furn_soc:"State of charge (%)",furn_export:"Export power (W, separate sensor, optional)",furn_export_hint:"If your meter reports import and export in two sensors (e.g. Growatt, Tibber Pulse), take the import sensor as power above and the export sensor here. A signed sensor does not need this.",furn_charge:"Charging power (W, separate sensor, optional)",furn_charge_hint:"If your battery reports charging and discharging in two sensors (e.g. Anker Solix), take the discharging sensor as power above and the charging sensor here. A signed sensor does not need this.",furn_wallbox_status:"Status (charging, plugged in)",roof_only_note:"\u{1F3E0} Roof: only roof sections and roof windows can be moved here; rooms and furniture are locked.",roof_windows:"Roof windows",roof_window:"Roof window",roof_windows_hint:"Roof windows lie in the roof face, with a blind and contacts like windows. Drag them in the plan, also onto another roof face.",roof_window_tilt:"Tilt contact",roof_window_name:"Name (optional)",roof_window_motor:"Window motor (cover, optional)",roof_window_float:"Show over the room without the roof",roof_window_float_hint:"When the roof fades out as you zoom in on a floor or a room, the window stays where it is over the room \u2013 open, tilted, with its blind. This works over rooms of the floor the roof sits on; where the slope reaches down over a lower floor, the windows stay in the roof. Off: it shows in the roof only.",roof_window_motor_hint:"A window motor (Velux, Roto, Fakro) reports its position as a cover: the sash opens in 3D as far as the motor stands. A contact or tilt contact still works without a motor.",roof_window_hint:"Open, the sash swings out, hinged at the top; tilted, a little; and the frame glows warm; the blind comes down over the glass from the top. In a roof section the window cuts a hole into the slope, so the attic looks out through it.",solar_align_left:"Left",solar_align_center:"Centre",solar_align_right:"Right",compass_n:"north",compass_ne:"north-east",compass_e:"east",compass_se:"south-east",compass_s:"south",compass_sw:"south-west",compass_w:"west",compass_nw:"north-west",furn_meter:"Electricity meter",furn_grid_point:"Grid connection",furn_model:"Model",inverter_std:"Standard (wall unit with display)",inverter_slim:"Slim and tall (light strip)",inverter_hybrid:"Hybrid (round dial, fans)",battery_std:"Tower (stacked modules)",battery_wall:"Wall battery (flat, hanging)",battery_cube:"Compact (balcony battery)",furn_inverter:"Solar inverter",furn_home_battery:"Home battery",furn_wallbox:"Wallbox",furn_group_kitchen:"Kitchen",furn_group_sleeping:"Sleeping",furn_group_bath:"Bath & laundry",furn_group_work:"Work & other",furn_entity:"Device (switch, plug \u2026)",furn_state_entity:"State from (optional)",furn_state_entity2:"Second state (the other half)",furn_state_split:"Halves",furn_state_left_right:"Left / right",furn_state_top_bottom:"Bottom / top (bunk bed)",furn_state_hint:"The item glows while the entity reports on, occupied or home \u2013 a bed with an occupancy mat, an armchair, the sauna. Two entities light the halves: left and right, bottom and top for a bunk bed.",furn_entity_tv:"TV (media player or smart plug)",fix:"Fix",lock_plan:"\u{1F512} Floor plan",start_view:"Start view",start_view_hint:"The 3D view, the card and the kiosk open the house with this view, e.g. from the garden side. Turn, zoom and move the house in the 3D pane on the right until it fits, then remember it.",start_view_card:"If a card should open with a different view, put this line into its YAML configuration.",start_view_set:"Remember the current 3D view as the start",start_view_reset:"Default",start_view_saved:"An own start view is saved.",climate:"Room climate",opening_mark:"Highlight in 3D",opening_mark_open:"When open",opening_mark_closed:"When closed (e.g. WC)",opening_mark_hint:"A highlighted window or door glows warm. \u201CWhen closed\u201D needs a contact; without a sensor nothing is highlighted.",marker_show_always:"Always show",marker_show_active:"Only while active",marker_show_no_power:"Without watts",marker_show_never:"Hide",card_marker_names:"Own names at the markers",card_marker_names_hint:"Every device with an own name shows it small under its marker \u2013 three thermometers in the garden stay apart.",furn_power:"Power sensor (W)",furn_meter_reading:"Meter reading (m\xB3 or litres)",furn_holo:"Hologram over the device (Energy Pro)",furn_holo_hint:"A glass card over the device with its power now, today's consumption and the day curve \u2013 in the house and the floor view. Needs a power sensor.",holo_dev_now:"now",furn_links_hint:"With a power sensor the item shows its watts and gets an energy cable.",furn_links_hint_tv:"The screen glows while the TV is on, in the colour of the app (Netflix, YouTube \u2026); the label shows the app or title.",floor_lights:"{n} lights on",now_title:"What's going on?",now_open_one:"1 window or door open",now_open:"{n} windows and doors open",now_tilted:"tilted",now_unlocked_one:"1 door not locked",now_unlocked:"{n} doors not locked",now_home:"At home",now_away:"Away",now_nobody:"Nobody at home",now_lights_one:"1 light on",now_lights:"{n} lights on",now_battery:"Battery",now_car_away:"away",now_calm:"All is well",now_calm_away:"You are away \u2013 all is well at home",now_calm_detail:"No warning, nothing open, nothing to do.",now_try:"New for phones: \u201CWhat's going on?\u201D \u2013 your home at a glance.",now_try_yes:"Try it",now_try_no:"No thanks",now_lights_off:"All off",now_lock:"Lock",now_check:"House check",now_check_hint:"Before leaving or going to bed: look at everything open or switched on, one after another, and switch it off.",now_next:"Next",now_done:"Done",now_check_done:"House check done",now_check_nothing:"All shut, all off.",now_window_hint:"shut it by hand",now_all_lights_off:"All {n} lights off",nav_now:"Now",nav_rooms:"Rooms",nav_covers:"Blinds",nav_more:"More",nav_whole_floor:"Whole floor",nav_all_up:"All up",nav_all_down:"All down",nav_house:"Whole house",nav_solo:"Room on its own",nav_solo_hint:"A room you jump into stands alone in the picture, without the rest of the house.",nav_off:"Phone view off",now_setting:"Phone view",now_setting_hint:"The house without its header, and a bar at the bottom: Now (what is going on, with \u201CAll off\u201D and the house check), the rooms by floor, the blinds and More.",floor_open:"{n} open",floor_persons:"{n} people",energy_consumption:"Consumption",energy_grid_import:"Grid import",energy_grid_export:"Export",energy_solar:"Solar",energy_battery:"Battery",energy_tariff:"Tariff",energy:"Energy",holo_gas:"Gas",holo_water:"Water",holo_today_short:"today",tool_meter:"Meter",hint_meter:"Tap the spot of the meter",presence:"Presence"},sl={};function rl(r){Object.assign(sl,r)}function vt(r,t,e={}){let i=Cu[t]??sl[t]??t;for(let[o,s]of Object.entries(e))i=i.replace(`{${o}}`,String(s));return i}function Jt(r,t,e=2){return t.toLocaleString(r?.language??void 0,{maximumFractionDigits:e})}var Wu={fx3d:"Effects",fx3d_hint:"Show weather, sun, pets and ghost in the editor's 3D pane too (off: a quiet pane for drawing)",add_floor:"Add floor",floor_empty:"Empty floor",ha_floor:"Floor in Home Assistant",no_ha_floor:"\u2013 none \u2013",area_rooms:"Add rooms from HA areas ({n})",area_rooms_hint:"Adds a room (4 \xD7 3 m) for each area of this floor \u2013 then drag it into place and adjust the corners",floor_name:"Name",floor_shift:"Shift the floor (m)",floor_shift_x:"X \u2192 to the right",floor_shift_z:"Z \u2193 downwards",floor_shift_apply:"Shift",floor_shift_hint:"Moves every room, furniture item, device, outdoor area, free wall and the background image of this floor by X and Z. Roof sections and cables stay.",delete_floor:"Delete floor",top_hung:"Top-hung (opens outwards at the bottom)",top_hung_hint:"The window hangs at the top and its bottom opens outwards \u2013 open and tilted look alike.",floor_copy:"Duplicate floor",floor_copy_name:"{name} (copy)",floor_copy_hint:"Puts the floor once more on top of the house: rooms, walls, windows, doors and furniture, without links to Home Assistant (the devices up there are other ones).",delete_floor_confirm:"Delete floor \u201C{name}\u201D with all its rooms?",move_up:"Move up",move_down:"Move down",floor_order_hint:'Only changes the order of the floors in the list and the floor pictures. Where a floor sits in the 3D house comes from its "height above the ground".',default_floor:"Ground floor",new_floor:"Floor {n}",tool_select:"Select",floor_label:"Floor:",floor_settings:"Floor settings",floor_settings_of:"Floor {floor}",floor_none_hint:'Add your first floor at the top with "Floor" \u2192 "Add floor".',tool_group_build:"Build",tool_group_outside:"Outside",tool_room:"Room",tool_rect:"Rectangle",tool_polygon:"Free shape",undo:"Undo",redo:"Redo",fit_hint:"Bring the whole floor plan of the floor into view (with the garden when outside)",room_name:"Name",room_openings:"Doors and windows",no_area:"No area",material:"Floor",strip_length:"Length (m)",strip_thickness:"Thickness (m)",delete_point:"Delete corner",duplicate:"Duplicate",tech_open:"Draw the technical room",tech_open_hint:"Then tap the wall in the plan your equipment hangs on.",tech_step:"Step {n}",tech_step_feed:'Tap "{name}" on the left, then the spot on the wall where the line comes in (right at the bottom: out of the floor).',tech_step_devices:"Tap the filter pump and the sand filter on the left \u2013 they stand at the wall. The heat pump and dosing unit if you have them.",tech_step_line:'Draw a line: from "{a}" to "{b}". Just press on the one and drag to the other.',tech_step_loose:"A pipe still ends loose \u2013 draw it on to a device or a line, or delete it (\u270B Select).",tech_step_drawing:"Drag on or tap point by point \u2013 the line ends on a device, a line or a pipe.",tech_step_fit:"Tap the pipe the valve (sight glass) goes into \u2013 it lights up orange.",tech_mode:"Pool equipment",tech_mode_hint:"Draw the technical room on this wall: bring the pool's lines in, put the devices up, draw the pipes",tech_draw:"Draw",tech_ask:"Pipe laid \u2013 on to the pool? Then a hole with the way outside goes here:",tech_ask_loose:"Leave it open",tech_step_tee:"Tap the pipe where the branch goes \u2013 it is cut there, and from the T-piece you draw the next line.",tech_pick:"Select",pool_delete_confirm:"Delete the pool with all {n} pipes?",tech_erase:"Erase",tech_erase_hint:"Tap a pipe, ball valve, sight glass or hole \u2013 it is removed. Drew it wrong? Undo helps too.",tech_feeds:"Lines from the pool",tech_devices:"Devices",tech_fittings:"Fittings",tech_hint:"Like a pen: press on a device and draw the line \u2013 wiggles go, the pipes run level and upright. A stroke ending on a device or pipe joins there; one ending on nothing is asked where it goes (skimmer, bottom drain, inlets, waste) and NeonPlan lays the hole and the way outside itself.",tech_no_ports:"First put the skimmer, bottom drain and inlets at the pool with the pool tool.",tech_ok:"All connected \u2013 the water flows.",tech_issue_loose:"{n} loose pipe ends",tech_issue_port:"{name} not connected",tech_issue_feed:"{name} not brought in yet",tech_feed_place:"Tap where the line comes into the room \u2013 right at the bottom: out of the floor, higher up: through the wall.",tech_start:"Tap a device or a line and draw a line.",feed_skimmer:"Skimmer",feed_inlet:"Inlets",feed_waste:"Waste drain (backwash)",hp_ports:"Connections",pool_depth:"Basin depth (m)",pool_rim:"Rim above the lawn (m)",pool_depth_hint:"Basin depth: from the rim down to the floor. A 1.50 m deep pool standing 20 cm out of the lawn: depth 1.50, rim 0.20. The water stands 15 cm below the rim.",pool_depth_ground:"The depth shows in 3D once the pool lies in a lawn, terrace or other area \u2013 without ground around it the basin would show from outside.",pool_port_depth:"Depth",pool_port_depth_hint:"How far below the water line (m): inlets usually 0.30, the skimmer at the water line",block_some_fixed:"\u{1F512} A part of it is fixed \u2013 the block moves once all parts are released.",unfix_all:"Release all",wv_block_all:"Whole block",wv_block_one:"This part only",wv_gap:"Gap: {w} \u2013 this fits in:",wv_gap_hint:"Tap a free spot on the wall: what fits there appears here.",wv_kit_title:"Onto the wall",wv_recent:"Recently used",wv_none_fits:"Nothing fits into this gap.",block_title:"Furniture block",multi_title:"{n} items selected",block_hint:"A click selects the whole block, dragging moves it. One part on its own: double-tap it or pick its name below.",multi_hint:"Shift + click adds or removes items, Shift + drag over empty ground draws a frame. Move, turn or copy them together, or join them into a block.",block_part_edit:"Edit only this part",block_break:"Break up block",block_make:"Join into a block",multi_mode:"Select several (a tap adds, a drag draws a frame)",block_part:"Part of a block.",block_select:"Select the whole block",block_delete:"Delete {n} items?",block_delete_fixed:"Delete {n} items? Some of them are fixed.",new_room:"Room {n}",side_resize:"Drag the side bar wider or narrower",settings_house:"House",settings_weather:"Weather & warnings",settings_modules:"Modules",settings_topics:"All settings",settings_group_house:"House & plan",settings_group_look:"Look",settings_group_screens:"Screens",settings_group_extensions:"Extensions",settings_group_system:"System",module_no_settings:"This module has no settings of its own.",modules_waiting:"{n} module(s) wait for your approval:",module_waits:"Waits for your approval \u2013 it runs only after you have looked at the code and approved it.",module_update_waits:"Update to v{to} waits for your approval (v{from} keeps running until then).",module_waits_where:"Approve it under Extensions \u2192 Modules.",module_review:"View code & approve",module_review_update:"View update & approve",module_review_title:"Approve module: {name}",module_review_meta:"By {publisher} \xB7 version {release} \xB7 {kb} KB \xB7 fingerprint {sha}",module_review_note:"A module is code that runs in your browser with your Home Assistant access. NeonPlan starts it only after your approval, and every update needs your approval again. Approve it only if you trust the publisher.",module_approve:"Approve",module_approved:"{name} is approved and runs now.",module_review_admin:"Only an administrator can approve modules.",module_imported_waits:"It runs only after your approval (Extensions \u2192 Modules).",voice_sentences_kept:"You changed the sentence file for {langs} yourself \u2013 NeonPlan leaves it alone.",voice_sentences_failed:"The sentence file could not be written.",voice_sentences_file:"NeonPlan creates the file custom_sentences/<language>/homeplan3d.yaml only when you pick sentences here. A file you changed yourself is never overwritten; removing the integration deletes NeonPlan's file.",modules_none:"No module installed yet.",pack_pro_module:"Pro add-on by {publisher} \xB7 becomes a module",pack_fun_module:"Fun pack by {publisher} \xB7 becomes a module",module_import:"Import a module \u2026",module_imported:"Imported \u201C{name}\u201D by {publisher}",module_import_hint:"Modules come as local .json or .fp3dpack files with code that NeonPlan loads and runs only after you approved it. The sentences of a voice module then show under \u{1F399} Voice control.",pendant_shape:"Shape",pkg_open:"Furnish \u2026",pkg_hint:"Furniture goes against the room's walls; lamps link to the area's lights. Adjust single items afterwards \u2013 Ctrl+Z takes it all back.",pkg_done:"{n} items placed \u2013 Ctrl+Z takes it back.",spots_place:"Place spots",spots_type:"Lamp",spots_cols:"Columns (left\u2013right)",spots_rows:"Rows (front\u2013back)",spots_add:"Place {n} lamps",spots_placed:"{n} lamps placed.",spots_hint:"All lamps follow the chosen light (e.g. spots on one dimmer). Afterwards each can be moved and linked to another light like any furniture.",backup:"Backup",backup_history:"Restore points",backup_none:"None yet. While editing, a restore point is kept at most every 10 minutes.",backup_summary:"{rooms} rooms, {furniture} items",backup_restore:"Restore",backup_restore_confirm:"Restore the state of {time}? The current state is kept as a restore point.",backup_restored:"Restored.",backup_file:"File",backup_export:"Export",backup_export_share:"Share as template",backup_export_share_hint:"Without areas, devices, sensors and images \u2013 for passing on to others.",backup_import:"Import \u2026",backup_import_confirm:"Replace the whole plan with the file? The current state is kept as a restore point.",backup_import_error:"The file is no HomePlan 3D plan ({error}).",backup_connection_error:"The connection to Home Assistant dropped during the transfer. The backup itself is fine \u2013 please reload the page and try again.",backup_imported:"Imported.",backup_hint:"Background images are not part of the file.",backup_full:"Full backup",backup_full_export:"Back up everything (plan, pictures, packs)",backup_full_import:"Restore a full backup \u2026",backup_full_hint:"One file with the plan, every background and screen picture and the installed packs. On restore every pack is checked again.",backup_full_confirm:"Replace the plan, the pictures and the packs with the backup? The current state stays as a restore point.",backup_full_not_backup:"This is not a full HomePlan 3D backup.",backup_full_restored:"Backup restored: {packs} packs, {pictures} pictures.",backup_full_skipped:"Skipped (not verifiable or bound to another installation): {packs}.",export_name_full:"full",device_confirm:"Ask before switching",device_confirm_hint:"A tap in 3D, the quick menu and the room panel ask first. A double tap on the room leaves this device out.",cover_confirm_hint:"Open, close and positions ask first in the quick menu and the room panel, and a swipe on the marker no longer moves the blind (it turns the view instead). Stop never asks.",split_handle_hint:"Drag: width of the plan and the 3D view",wall_exterior:"Exterior wall (m)",wall_interior:"Interior wall (m)",background:"Template (floor plan image)",background_upload:"Choose image \u2026",background_width:"Width in plan (m)",background_opacity:"Opacity",background_rotation:"Rotation (\xB0)",background_edit:"Move, scale and turn",background_edit_done:"Done",background_remove:"Remove template",hint_empty:"Add a floor first.",overlap_warning:"Rooms overlap \u2013 walls there are incomplete.",read_only:"Only administrators can edit the floor plan.",plans_title:"Floor plans",plans_intro:"Several buildings or flats in one installation: the house, the garage, the garden house, a holiday flat. Each floor plan has its own floors, rooms and restore points; choose at the top which one is shown.",plan_icon:"Choose an icon",plan_name:"Name of the floor plan",plan_size:"{floors} floor(s) \xB7 {rooms} rooms",plan_up:"Move up",plan_down:"Move down",plan_open:"Open",plan_shown:"shown",plan_delete:"Move to the bin",plan_main_keeps:"Main plan",plan_main_keeps_hint:"The main plan is always there \u2013 it cannot be deleted. You can rename it and delete its floors in the editor, and carry on drawing there.",plan_delete_confirm:"Move \u201C{name}\u201D to the bin? It can be restored for {days} days.",plan_new_name:"Floor plan {n}",plan_new_placeholder:"Name, e.g. Garden house",plan_from:"From",plan_from_empty:"Empty",plan_from_copy:"Copy of \u201C{name}\u201D",plan_from_file:"From a file (export)",plan_create:"Create",plan_locate:"Live Presence",plan_locate_hint:"Telling who is in which room works with one floor plan.",plan_locate_other:"Live Presence works with the floor plan \u201C{name}\u201D. Switch to it, or choose another one in \u2699 \u2192 Floor plans.",plan_trash:"Bin",plan_trash_days:"{n} days left",plan_restore:"Restore",plan_id_hint:"The id for the dashboard card (plan: \u2026)",site_intro:"Where do the other buildings stand beside the house? Drag them to their place and turn them to fit \u2013 then choose \u201CProperty\u201D at the top and see everything together in 3D. Unticked, a floor plan is somewhere else (a holiday flat).",site_turn_left:"Turn 15\xB0 left",site_turn_right:"Turn 15\xB0 right",site_turn_90:"Turn by 90\xB0",site_elsewhere:"is somewhere else",room_card:"Card for this room",room_card_hint:"Makes a card template that shows only this room \u2013 for the tablet in it. On the tablet you then just pick the template.",devices_none_area:"Link the room to an area and its devices appear here.",devices_none:"The area has no suitable devices.",devices_place_all_n:"Place all {n} \u2026",devices_place_all_confirm:"Put {n} devices into the room at once? (Ctrl+Z or \u201CUndo\u201D takes them all back in one step.)",devices_src_area:"This area",devices_src_other:"Other areas",devices_src_none:"No area",panel_hide:"Hide from the room panel",panel_unhide:"Show in the room panel again",panel_state_hide:'Hide the state in the room panel (e.g. a cover that only reports "unknown")',panel_state_show:"Show the state in the room panel again",devices_place:"Place",devices_remove:"Remove",devices_hint:"Placed devices appear in 3D. Drag them in the plan to move them.",camera_fov:"Field of view (\xB0)",camera_reach:"Reach (m)",camera_tilt:"Tilt down (\xB0)",camera_aim_hint:"In the plan the wedge shows where the camera looks. The handle at its tip turns the camera and sets its reach. In 3D the wedge ends at the first wall.",camera_detect_found:"Detection (camera cockpit): {n} sensors found on the device \u2013 {kinds}. When one reports something, a pin stands in front of the camera in the 3D view; the camera wall (Cameras switch at the bottom of the 3D view) shows every live picture.",camera_detect_none:"Detection (camera cockpit): the camera's device has no motion or detection sensors. Pins appear as soon as the integration provides some (Frigate, UniFi Protect, Reolink \u2026).",camera_detect_choose:"Choose the detection sensors yourself",camera_detect_choose_hint:"Only the ticked sensors count for pins, the motion trail and the live director \u2013 sensors of another device too, e.g. Frigate's person sensor for a Reolink camera. Without the tick NeonPlan takes every sensor on the camera's device.",camera_detect_add:"Add a sensor",camera_cone:"Show the field of view in 3D",camera_detect_pins:"Show detection symbols (person, car, animal)",camera_detect_popup:"Pop up the picture on a new detection",camera_detect_popup_hint:"Camera Cockpit: when the camera detects something new (person, car, motion), its picture shows for 20 seconds at the bottom right \u2013 a tap looks through the camera.",camera_detect_pins_hint:"Off: a detection shows no symbols over the camera, only the field of view turns red \u2013 calmer on a wall tablet.",room_cleaning_hint:"The script or button that sends the robot vacuum to this room (the room cleaning of your robot's integration). The room panel then shows \u201C\u{1F9F9} Vacuum\u201D, and \u201Cvacuum here\u201D or \u201Cvacuum the kitchen\u201D works by voice.",favorites:"Favourites",favorites_hint:"Scenes, scripts, automations, buttons and switches for the central menu (star) of the 3D view \u2013 party, presence simulation, shading, watering.",favorites_add:"Add a favourite",background_handles_hint:'The picture now has handles like a piece of furniture: drag moves it, the lower right corner scales it, the round handle on top turns it (Shift for 15\xB0 steps). When it fits, tap "Done" \u2013 then it stays put.',background_fixed_hint:'The picture stays put, you can draw over it. To adjust it, tap "Move, scale and turn".',bg_level:"Straighten",bg_level_cancel:"Cancel straightening",bg_level_first:"Tap the start of a wall in the picture that should run straight (horizontal or vertical).",bg_level_second:"Now tap the end of that wall \u2013 the picture turns to fit.",bg_ruler:"Scale with a ruler",bg_ruler_cancel:"Cancel the ruler",bg_ruler_first:"Tap the start of a stretch of known length in the picture \u2013 e.g. a dimensioned wall.",bg_ruler_second:"Now tap the end of the stretch.",bg_ruler_length_hint:"Measured in the plan: {m}. Enter the real length and the picture is scaled to fit.",bg_ruler_length:"Real length (m)",bg_ruler_apply:"Apply the scale",map_start_title:"Start with the map",map_start_text:"Bring in your house from the map as a template \u2013 position, size and north are right from the start. Then draw the outer walls on the outline or lay your floor-plan picture exactly onto it.",map_start_load:"Load the map",map_start_ready:"Your house from the map is dashed yellow. Draw the outer walls on it; the corners snap. Load a floor-plan picture under \u201CTemplate\u201D and lay it exactly onto it with \u201CAlign to the map\u201D.",map_start_ok:"Got it",bg_map:"Align to the map",bg_map_cancel:"Cancel aligning",bg_map_hint:"Lays the picture onto your house from the map with four taps: size, turn and position at once.",room_start_view:"View as this room's start",room_start_view_hint:"When you tap the room in 3D, the camera flies to exactly the view the 3D pane on the right shows now \u2013 angle, zoom and framing. Turn on 3D beside first, turn and zoom in on the room, then tap.",room_start_view_reset:"Remove the room's start view (from above again)",room_start_view_need_pane:'Turn on "3D beside" first, then turn and zoom the room the way it should open.',floor_start_view:"View as this floor's start",floor_start_view_hint:"This floor opens in 3D the way the 3D pane on the right stands right now \u2013 e.g. the ground floor from the front and the upper floor from the back. Turn on 3D beside first, turn it, then tap.",floor_start_view_reset:"Remove the floor's start view (like the house again)",floor_start_view_need_pane:'Turn on "3D beside" first and turn the floor the way it should open.',glow_scale:"Glow in 3D (%)",glow_scale_hint:"How strongly the lamp glows in 3D: below 100 % tones down bright LED strips so the room does not burn out; above 100 % makes a weak lamp glow more. Switches nothing in Home Assistant.",vehicle_to_spot:"Turn into a parking spot",vehicle_to_spot_hint:"A vehicle as plain furniture always stands there. As a parking spot it appears only while a sensor reports the car, and that is where Car Pro is set up (charge, range, lock, climate).",as_furniture:"Show as furniture",as_furniture_hint:"Replaces the pin by a furniture item in the same place, linked to this device \u2013 a speaker for a media player, a lamp for a light. Ctrl+Z takes it back. A camera keeps its pin with all its camera settings; the model only joins it.",as_furniture_pick:"Pick furniture \u2026",camera_look_builtin:"Built-in camera model",as_device:"Back to a device pin",as_device_hint:"Replaces the furniture by the plain pin of its device in the same place.",presets:"Stations and playlists (Sound & Cinema)",presets_hint:`Shown in every speaker's quick menu under "Play", next to the player's sources. For an Echo (Alexa Media Player): type SPOTIFY, AMAZON_MUSIC or TUNEIN and as content what you would say ("Rock Antenne"). For Sonos, Music Assistant and others: type music or url with a stream address or a URI.`,preset_type:"Type",preset_type_hint:"media_content_type of play_media, e.g. music, url, playlist, SPOTIFY, AMAZON_MUSIC, TUNEIN",preset_content:"Content",preset_content_hint:"media_content_id: stream URL, URI (spotify:playlist:\u2026) or, for Alexa, a search phrase",preset_add:"Station or playlist",own_buttons:"Own buttons",own_buttons_hint:"Shown in the central menu (star) below the favourites: open a dashboard path, show an entity's details, call a service, or open a browser_mod popup with your own card.",own_button_label:"Label",own_button_action:"Action",own_button_new:"New button",own_button_add:"Own button",own_data:"Data (JSON)",own_data_hint:`For a service its data, for fire-dom-event the event's content, e.g. {"browser_mod": {"service": "browser_mod.popup", "data": {\u2026}}}.`,own_data_bad:"Not a valid JSON object.",wall_view:"Wall view",joint_name:"Name (say hole skimmer)",conn_hole_out:"{name}: from inside out",conn_hole_in:"{name}: from outside in",hint_joint_place:"T- or Y-piece: tap the plan \u2013 tapped on a pipe, it is put into the pipe",port_inside:"inside",port_outside:"outside",joint_add_tee:"T-piece",joint_add_y:"Y-piece",wall_run_place:"Tap the wall where it goes",pool_valve_type:"Multiport valve",pool_loose_end:"open end",pool_holes_hint:"Holes in walls and the floor are set in the wall view (side bar).",wall_kit_pool:"Pool equipment",wall_kit_energy:"Energy",wall_run_add:"+ Pipe",wall_run_start:"Pipe: start at a device, on a pipe (T-piece) or on the wall",wall_run_next:"Set more points \u2013 it ends at a device or on a pipe; double click or Enter finishes",wall_run_down:"\u2193 Into the floor",wall_run_through:"\u27C2 Through the wall",wall_run_done:"Done",wall_run_fit:"Tap the pipe where it goes",wall_run_valve:"Ball valve",wall_run_sight:"Sight glass",wall_run_pipe:"Pipe",wall_run_pt:"Height of the point (m)",wall_run_more:"Draw on",wall_run_tip:"Drag points \xB7 double click removes \xB7 tap a ball valve: open/closed",wall_view_turn:"Turn by 45\xB0 \u2013 at the wall it moves back into the room",wall_view_fixed:"Fixed \u2013 release it to drag",wall_view_3d:"3D in the room",wall_view_lift:"Drag up or down: height above the floor",wall_zoom_hint:"Zoom: mouse wheel or two fingers",wall_zoom_all:"Whole wall",wall_view_hint_3d:"Tap a piece and drag it on the floor \xB7 mouse wheel or two fingers: closer or further away \xB7 middle or right mouse button (two fingers on a tablet): look around \xB7 type distances and height below \xB7 arrows left and right: to the next wall",wall_view_front:"Wall from the front",wall_view_depth:"Distance from the wall (m)",wall_view_room:"See this room's walls from the front",hint_wall_pick:"Wall view: click into the room (or near a wall)",wall_view_open:"See the wall from the front: move the furniture on it along the wall and up or down",wall_view_hint:"Drag to move along the wall and \u2013 for hanging pieces \u2013 up or down \xB7 arrow keys 1 cm, with Shift 10 cm \xB7 edges snap to the wall's ends, doors, windows and other furniture (Alt: free) \xB7 double-click opens the piece in the plan",wall_view_empty:"Nothing at this wall yet \u2013 furniture standing with its back to the wall or hanging on it shows here.",wall_view_left:"Distance from the left (m)",wall_view_floor:"stands on the floor",wall_view_form:"Edit in the plan",wall_prev:"Previous wall",wall_next:"Next wall",tool_opening:"Doors & windows",tool_furniture:"Furniture",panel_pin:"Show in the room panel",panel_unpin:"Don't show in the room panel",devices_panel_hint:"The room panel shows the devices in the plan. \u2606 adds a device to the room panel without placing it.",director_hint:"A screen shows by itself what happens in the house: the doorbell rings \u2013 the view flies to the front door and looks through its camera. Every event is off until you switch it on.",director_here:"Switch on on this device",director_here_hint:"Only for this browser, e.g. the wall tablet. On a dashboard card you switch the live director on in the card settings.",director_doorbell:"Doorbell rings: fly to the door and look through the camera",director_doorbell_entity:"Doorbell",director_doorbell_camera:"Camera at the door",director_no_doorbell:"No doorbell found. Choose your doorbell's event or binary sensor entity.",director_no_camera:'Only cameras placed in the floor plan are listed here. In the editor, select the room the camera hangs in and put it in the plan with "Place".',director_motion:"A camera sees someone",director_appliances:"Washer, dryer or dishwasher finished",director_alerts:"New warning (smoke, water, alarm, window in the rain \u2026)",director_hold:"Back after (seconds)",director_back_hint:"Then the view goes back to where it was \u2013 unless someone touched the screen meanwhile. Someone using the tablet is only interrupted by the doorbell and by warnings. The doorbell stays twice as long.",voice_hint:"A microphone button at the bottom left of the 3D view: tap it and speak. \u201CShow the living room\u201D, \u201Cupper floor\u201D or \u201Cthe whole house\u201D shows the place; anything else (\u201Cturn on the hall light\u201D) goes to Home Assistant's Assist.",voice_here:"Switch on on this device",aliases_hint:'Further names, comma separated \u2013 so you ask for the "Smart TV Pro" as "living room TV" or "telly". Used by voice control and the search.',aliases_placeholder:"e.g. living room TV, telly",voice_understands:"What NeonPlan understands",voice_examples:"\u201CShow the living room\u201D|\u201CGo to the upper floor\u201D|\u201CShow the whole house\u201D|\u201CShow the washing machine\u201D / \u201CWhere is the dryer?\u201D|\u201CShow the front door camera\u201D / \u201CShow the driveway camera\u201D|\u201CShow the cameras\u201D|Anything else (\u201Cturn on the hall light\u201D) goes to Assist",voice_needs:"Needs https, the microphone allowed (in Fully Kiosk: Web Content Settings \u2192 microphone access) and an Assist pipeline with speech to text. On a dashboard card you switch the button on in the card settings.",voice_room:'Room of this device (for "here")',voice_room_none:"None (as before)",voice_room_hint:'When the tablet hangs in a room, sentences without a room name are enough: "Lights on", "Turn off the lights here" or "Close the blinds" then apply to this room. When you name a room, that room counts. You can choose rooms that have a Home Assistant area. A voice device like the Voice PE does not need this, it knows its area itself.',director_mic_test:"\u{1F399}\uFE0F Test the microphone",director_mic_hint:"Checks https, the microphone and Assist's speech to text on this device and shows which room a sentence would open. Nothing is switched.",voice_pipeline:"Assist pipeline on this device",voice_sentences:"Sentences for Assist",voice_sentences_hint:'What Assist hands to NeonPlan. Questions like "Which windows are open?" are otherwise answered by Home Assistant itself \u2013 "Ask the house which windows are open" always reaches NeonPlan.',voice_pipeline_preferred:"Preferred one in Home Assistant",voice_pipeline_no_stt:"no speech to text",backdrop_kind:"Behind the house",backdrop_color:"One colour",backdrop_top:"Colour at the top",backdrop_bottom:"Colour at the bottom",backdrop_image_url:"Picture address",backdrop_dim:"Darken",backdrop_image_bad:"This address does not work: https://\u2026 or a path like /local/background.jpg",backdrop_hint:"Put the picture into config/www in Home Assistant, then it is /local/filename.jpg. Darkening keeps the neon lines readable. Costs no performance \u2013 old tablets too.",director_live:"Live picture when looking through",director_live_hint:"Instead of a still every few seconds the camera's video runs (through Home Assistant's player). Needs more power \u2013 better leave it off on very old tablets.",director_triggers:"Own triggers",director_triggers_hint:"When one of these entities goes on or open \u2013 a second doorbell, the garage door, the garden gate \u2013 the view flies there and looks through the camera chosen (without one: to the device).",director_trigger_entity:"Trigger",director_trigger_add:"+ Add a trigger",weather_effects:"Weather effects in 3D",rain_entity:"Rain from your own weather station",rain_entity_hint:"A rain sensor (on = rain) or a rain rate (mm/h) of your weather station says whether it rains at the house \u2013 for the rain warning and the rain in 3D. Without one the weather entity decides.",rain_ignore:"No rain warning",rain_ignore_hint:"This window may stay open in the rain (under a canopy, say): no rain warning for this window, all others still warn.",outage_entity:"Report a power outage with",outage_entity_hint:'An entity that reports a power outage: a grid sensor (binary_sensor of class power \u2013 "off" means no power), a UPS ("on battery"), a mains voltage below 100 V or a helper of your own that is "on" during an outage. A warning then shows, and the grid connection is crossed out.',sun_patches_hint:"With north set, the sunlight from sun.sun falls through the windows as bright patches on the floor. Untick it to keep the floor free of sun patches.",weather_entity_hint:"The weather entity provides rain, snow, fog and clouds for the 3D view; automatic takes the first one.",import_error_not_json:"The file is no JSON.",import_error_not_plan:"The file is no HomePlan 3D plan.",export_name_template:"template",export_name_backup:"backup",room_order_up:"Move the room up (earlier in the room bar)",room_order_down:"Move the room down (later in the room bar)",screens_title:"Open screens",screens_hint:"Every device NeonPlan is open on right now, and what it shows. A tablet asleep may be missing for a moment.",screens_none:"No NeonPlan screen is open right now.",screens_panel:"3D view (sidebar)",screens_card_own:"Card with its own settings",screens_since:"since {time}",screens_old:"old version \u2013 reload",screens_reload:"Reload",screens_unknown_device:"Unknown device",show_if_hint:"The piece stands in 3D only while an entity is in a state \u2013 the Christmas tree while input_boolean.christmas is on, the decoration only in December. The editor always shows it.",show_if_entity:"Entity",show_if_state:"State",show_if_state_hint:'Several states with commas (e.g. "on, home"); "<20" or ">80" compares a number; a "!" in front turns it round (shown in every other state). Empty means "on".',show_if_now_on:"shown now",show_if_now_off:"hidden now",ext_show_list:"Show the list",ext_hide_list:"Fold the list",ext_sum_packs:"furniture packs ({items} items)",ext_sum_feature_packs:"add-ons",ext_sum_modules:"modules",packs_hint:"Local JSON packs can be imported; their content is checked. No signature is required.",copy:"Copy",pack_import:"Import furniture packs \u2026",pack_imported:"Imported \u201C{name}\u201D by {publisher} \u2013 {n} items",packs_imported_n:"{n} of {total} packs imported",pack_by:"by {publisher} \xB7 {n} items",pack_features:"by {publisher} \xB7 Pro features: {n}",pack_module:"Module by {publisher} \xB7 runs in the house",pack_needs_update:"This add-on needs a newer NeonPlan version \u2013 please update HomePlan 3D (Settings \u203A System \u203A Updates) and reload the page.",pro_name_energy_pro:"Energy Pro",ext_title:"Extensions",ext_intro:"Local furniture packs and modules for HomePlan 3D. Every feature is available in this installation; install packs and modules here from files.",ext_pro:"Pro add-ons",fun_title:"Fun packs",fun_name_pets:"Pets",fun_feature_pets:"A cat, a dog or a rabbit lives in your 3D house: it walks through the rooms, lies down on the sofa, the bed or the rug and sleeps at night.",fun_intro_settings:"Free extras for fun \u2013 every feature is already on. Set them here.",fun_moved:"Fun packs are now set in the editor under \u2699 Settings \u2192 Fun packs. New fun packs are still installed here among the packs.",fun_open_settings:"Open the fun pack settings",fun_name_winter:"Winter & Christmas",fun_feature_winter:"A Christmas tree whose fairy lights glow with its plug, an Advent wreath that lights one more candle each Sunday of Advent by itself, a window star, a candle arch, a light-up reindeer, a snowman, presents and string lights.",winter_deco_hint:`The decorations are in the editor's furniture library under "Fun pack: Winter & Christmas". With "Only show while \u2026" they come back every December by themselves, e.g. while input_boolean.christmas is on.`,winter_roof_lights:"Fairy lights along the eaves",winter_roof_entity:"Shine with",winter_roof_auto:"Automatic: in the evening from the first Sunday of Advent to 6 January",winter_roof_color:"Colourful instead of warm white",winter_roof_outline:"Up the gables and along the ridge too (the whole roof)",winter_snow:"Snow on roof and lawn while it snows (melts when it thaws)",winter_firework:"Firework over the house at midnight on New Year's Eve",fun_name_halloween:"Halloween",fun_feature_halloween:"Pumpkins that glow with a light, a cobweb, bats, gravestones, a skeleton, a witch's cauldron and candles \u2013 and a ghost that floats through the house now and then.",halloween_ghost:"Let the ghost float",halloween_deco_hint:`The decorations are in the editor's furniture library under "Fun pack: Halloween". Pumpkin, cauldron and candles glow with a linked light.`,pets_show:"Show the pets",pet_add:"Add a pet",pet_name:"Name",pet_kind:"Animal",pet_fur:"Fur",pet_breed:"Breed",pet_floor:"Floor",ext_active:"active",ext_open:"Open extensions",ext_teaser_title:"More furniture and Pro features",ext_teaser_text:'Furniture packs and modules are under "Extensions" at the top.',pro_name_auto_pro:"Car Pro",pool_diameter:"Diameter (m)",tool_pool:"Pool",hint_pool_tech:"Choose a shape and draw the pool \xB7 tap a pool to select it \xB7 ports, devices and pipes on the right",hint_pipe_start:"Pipe: tap the start (port or device)",hint_pipe_pool:"Pipe: first tap the pool the pipes belong to",hint_pipe_next:"Tap corners, then the end (port or device) \xB7 Esc cancels",pool_tool_empty:"No pool on this floor yet: choose the shape above and draw the pool.",pool_choose:"Which pool?",pool_ports:"Ports",pool_ports_hint:"Skimmer and inlets sit on the rim, the bottom drain in the pool; the waste drain takes the backwash water. Move them in the plan.",pool_devices:"Equipment",pool_valve_position:"Six-way valve position",pool_valve_open:"open",pool_pipes:"Pipes",pool_pipe_draw:"Draw a pipe",pool_pipe_draw_hint:"Pipes connect ports and devices in the flow direction: from the skimmer to the pump, on to the filter, through the heat pump or the bypass to the inlets. At a split the water goes through the heat pump while it is on, else through the bypass; a closed ball valve stops it. Tap a ball valve in the plan to open or close it.",pool_pipe_height:"Height above the floor (m)",pool_pipe_reverse:"Reverse the flow direction",pool_above:"Above-ground pool (stands on the ground)",pool_above_hint:"A pool standing on the ground instead of let into it: a wall all around, the water just below the rim.",pool_height:"Pool height",car_hint:'One entity of the car is enough: NeonPlan finds the others on the same device in Home Assistant (charge, range, charging, cable, lock, climate, location). What it does not find you choose here; "None" switches a role off.',car_device:"Car (any entity of the car)",car_soc:"Charge (%)",car_range:"Range",car_plugged:"Cable plugged in",car_lock:"Lock",car_tracker:"Location (device_tracker)",pack_remove:"Remove",pack_remove_confirm:"Remove the pack \u201C{name}\u201D? Its furniture stays in the plan as plain boxes.",pack_error_other:"Import failed: {detail}",back_to_room:"Back to {room}",back_to_floor:"Back to the floor",furniture_into:"New items go into the middle of \u201C{room}\u201D.",furniture_pick_room:"Tip: tap a room first \u2013 new items then land in its middle.",chk_title:"Setup",chk_hint:"What energy and Energy Pro need. Tap a row to jump there.",chk_solar:"Solar field in place",chk_solar_add:"Put a solar field on the roof",chk_meter:"Meter with grid sensor",chk_hub:"Cable hub set",chk_meter_sensor:"Meter: grid sensor (W) missing",chk_meter_add:"Add the meter",chk_inverter:"Inverter with power sensor",chk_inverter_sensor:"Inverter: power sensor missing",chk_inverter_add:"Add an inverter",chk_battery:"Home battery with power and charge",chk_battery_sensor:"Home battery: power or charge missing",chk_battery_opt:"Home battery (optional)",chk_grid:"Grid connection set",chk_grid_opt:"Grid connection (optional, else automatic)",chk_pro_active:"Energy Pro is active",energy_sign_grid:"Exporting right now although there is no PV power: the grid sensor probably counts the other way round.",energy_sign_battery:"The battery charges without sun and without grid import: its sensor probably counts the other way round.",energy_sign_flip:"Flip the sign",energy_pro_active:"Energy Pro is active",energy_pro_active_hint:"Cables, living modules and the hologram are running. Gas, water and heat come as updates of this pack.",help_title:"Help and feedback",help_hint:"Please report problems as a GitHub issue and wishes as a discussion \u2013 nothing gets lost, and everyone sees the state.",help_issue:"Report a problem",help_idea:"Propose an idea",cables_title:"Cables (Energy Pro)",cables_hint:"Dashed: the cable finds its own way. Grab it in the plan or pick it here and press \u201CLay by hand\u201D: it then runs solid over your points at the set height, e.g. along the facade outside or under the ceiling, and several cables can run side by side.",cable_laid:"laid by hand",cable_lay:"Lay by hand",cable_auto:"Automatic again",cable_height:"Height above the floor (m)",cable_points_hint:"Drag the points in the plan. A click on the cable adds a point, a double click on a point removes it.",cable_other_floor:"This cable is laid on the floor {floor}: switch there to drag its points.",holo_settings:"Hologram (Energy Pro)",holo_settings_hint:"The hologram hangs on a solar field or floats free at a point in the plan; it keeps its size in the world and shrinks as you zoom out. Every further plant gets a card of its own over its field.",holo_field:"On the solar field",holo_field_auto:"Automatic (largest field)",holo_size:"Size (1 = normal)",holo_mirror:"Mirrored from behind (like glass)",holo_device_min_w:"Hide device cards below (W)",holo_device_house:"Device cards in the house view too",holo_device_house_hint:"Off: the cards over devices only show when their floor is open.",holo_plant_floor:"House balance and plant cards in floor views too",room_ceiling:"Ceiling height (m)",units:"Lengths",units_auto:"Automatic ({unit})",units_metric:"Metres",units_imperial:"Feet and inches",units_hint:`How the editor shows and reads lengths. Automatic follows Home Assistant's unit system. The plan always stores metres \u2013 type feet and inches as 8' 2", 98in or 8.2ft.`,room_area_net:"Area {a} \xB7 net {n}",room_area_net_hint:"Net: without the walls reaching into the room \u2013 shared interior walls stand half in the room, free walls and the gap behind a wall built in front of another do not count.",room_ceiling_hint:"Empty = the floor height. With a height of its own the room's walls end there (unless a neighbouring room is taller), and ceiling lamps hang from that ceiling \u2013 e.g. 2.5 m in a living room beside a 5 m garage.",holo_plant_floor_hint:"On: the cards stay visible when a floor is open \u2013 on the floor of their solar field (fields on the roof: the top floor, in the garden: the lowest).",holo_device_room:"Device cards in an opened room",holo_device_room_hint:"On: when you open a room, the cards of the devices in that room show (only that room's).",holo_mirror_hint:"Looking from the back of the solar field, the cards show their back \u2013 mirrored like a pane of glass. Off: they stay readable from everywhere.",holo_right:"Sideways offset (m, + = right)",holo_up:"Upward offset (m, up the slope)",holo_place:"Hangs",holo_place_field:"On a solar field",holo_place_free:"Free in the plan (drag the \u25C8 handle)",holo_free_hint:"A handle \u25C8 stands in the plan \u2013 drag it to where the hologram should float (beside the house too, say over the terrace). The card faces away from the house.",holo_no_field:"No solar field in the plan yet: the hologram floats beside the house.",holo_height:"Height above the ground (m)",sidelight_auto:"automatic",sidelight_hinge_hint:"The sidelight sits opposite the hinge otherwise; ticked, it sits next to the hinges.",sidelight_width_left:"Left sidelight (m)",sidelight_width_right:"Right sidelight (m)",flip_hinge:"Swap hinge side",flip_main_leaf:"Swap main leaf",flip_hinge_hint:"Hinges to the other side",flip_swing:"Reverse opening direction",flip_swing_hint:"The door swings into the room or to the other side",main_leaf:"Main leaf (seen from the room)",contact_main:"Contact main leaf",contact_second:"Contact second leaf",tool_outdoor:"Outdoor",tool_measure:"By measure",measure:"Room by measure",measure_start:"Tap the starting point in the plan, e.g. a room corner.",measure_from:"Start at {x} / {z} m \u2013 tapping moves the start.",measure_length:"Length of the next wall (m)",measure_close:"Close room",measure_undo:"Remove last wall",measure_gap:"Gap to the start: {gap} m (joined when closing)",measure_hint:"Tip: type a length and press an arrow key. With measured inside dimensions, use \u201CClose gaps\u201D afterwards.",rect_by_size:"Rectangle by size",rect_add:"Add rectangle",hint_outdoor_free:"Place the corners of the outdoor area \xB7 tap the first corner or press Enter to close \xB7 Esc cancels",outdoor_shape_rect:"Rectangle",outdoor_shape_free:"Free form",outdoor_type:"Type",outdoor_height:"Height (m)",outdoor_offset:"Height offset (m, \u2212 = lower)",outdoor_outline:"Show the outline",outdoor_outline_hint:"Unticked, the area draws no glowing line along its edge \u2013 for large plots made of several lawns.",outdoor_hint:"Outdoor lights (path light, garden spot, outdoor wall light) light all outdoor areas and the facade.",out_pool:"Pool",balcony_rail:"Railing height",outdoor_open:"Open (leave out the last edge)",outdoor_open_hint:"The edge from the last point back to the first is not drawn \u2013 a fence or pergola leaning against the house.",outdoor_bracing:"X-bracing",gate_hint:"Gates in the fence: a gap in one side, like a door in a wall. With an entity the gate opens in 3D too, and a tap on it switches it.",gate_n:"Gate {n}",gate_edge:"Side",gate_edge_n:"Side {n} ({len} m)",gate_kind:"Kind",gate_at:"Middle from the side's start",gate_flip:"Hinge on the other side",gate_flip_slide:"Opens towards the other side",gate_outward:"Opens outwards",gate_entity:"Motor or switch",gate_contact:"Contact (open/closed)",gate_time:"Run time (s)",gate_remove:"Remove gate",gate_add:"+ Gate in the fence",outdoor_cut:"Cut out of the areas beneath",outdoor_area_hint:"With an area the surface acts like a room: a tap in 3D opens it with the area's devices, it is in the room bar and wears its name.",outdoor_cut_hint:"Every area drawn before this one that contains it whole gets a hole here \u2013 a pond or a wild patch in the lawn.",outdoor_slope:"Slope (m)",outdoor_slope_hint:"Height difference from the high edge to the low edge; the high edge sits at the height offset. Lamps on the area follow.",outdoor_slope_dir:"Falls towards",north:"North (\xB0 clockwise from up)",north_hint:"North is needed for the sun (light through the windows).",device_centre:"To room centre",lights_spread:"Spread ceiling lights evenly",devices_search:"Search devices \u2026",devices_more:"+{n} more",devices_less:"less",devices_hide_all:"Hide all {n} in the room panel",devices_show_all:"Show all {n} again",gaps_close:"Close gaps",gaps_hint:"Join rooms up to 60 cm apart at one shared wall; the gap becomes the interior wall thickness.",gaps_none:"No gaps between rooms found.",straighten:"Straighten slanted edges",straighten_hint:"Finds room edges that are only a few centimetres off straight (a corner 1 cm out) and straightens them. Walls drawn slanted on purpose stay.",straighten_done:"{n} almost straight edges straightened.",straighten_none:"No slanted edges found.",gaps_closed:"{n} places closed.",gaps_closed_wall:"{n} places closed, interior wall now {t} m.",garage_hint:"The door follows a garage cover (position or open/closed) or a garage door contact of the room's area.",door_hint:"With a door contact the leaf swings open; without a sensor it stands half open.",terrain:"Ground",terrain_hint:"Where the ground lies around the house. What lies below it \u2013 a cellar, the lower part of a semi-basement \u2013 sits in the earth in 3D; lawns, paths and terraces lie on the ground.",terrain_level:"Ground height (m, ground floor = 0)",terrain_earth:"Show cellars in the earth",terrain_earth_hint:"Floors below the ground sit in the earth; open one and you see it as in a building pit. Off: they stand free as before.",terrain_cellar_hint:"Semi-basement: lower the ground height as far as the cellar should show \u2013 e.g. \u22121.2 m. Cellar windows below the ground get a light well.",terrain_no_cellar_hint:"A cellar is a floor with a negative elevation, e.g. \u22122.6 m.",terrain_reset:"Reset the ground",surround:"Surroundings",surround_hint:"Brings in the neighbourhood from the free map OpenStreetMap: the neighbours' houses at their height, streets, paths, water, parks and trees. NeonPlan lays the map under your house and turns north to match \u2013 so sun and shadows are right too, and the neighbours' houses cast their shadows into your garden.",surround_privacy:"For this, the location set in Home Assistant (Settings \u2192 System \u2192 General) is sent once to the public OpenStreetMap service Overpass. The neighbourhood then stays in the plan and is only fetched again when you tap it here.",surround_no_location:"Home Assistant has no location set (Settings \u2192 System \u2192 General).",surround_radius:"Radius",surround_show:"Show in 3D",surround_load:"Load surroundings",surround_reload:"Load again",surround_loading:"Loading the map \u2026",surround_remove:"Remove",surround_err_offline:"No map server could be reached. Is the browser online?",surround_stats:"{buildings} houses, {ways} streets and paths, {trees} trees \xB7 loaded on {date}",surround_align:"Align",surround_align_hint:"Your house from the map is dashed yellow in the plan. If it does not lie on your plan, turn and move the map here. North turns with it, sun and shadows follow.",surround_no_own:"The map has no house at your location. Align the map with the buttons until the streets fit.",surround_turn_left:"Turn the map anticlockwise",surround_turn_right:"Turn the map clockwise",surround_realign:"Align again",surround_north:"North: {deg}\xB0",surround_credit:"Map data \xA9 OpenStreetMap contributors",surround_flat:"Neighbours' houses as outlines only (flat instead of blocks)",surround_roofs:"Neighbours' houses with a gable roof (large buildings stay blocks)",surround_y:"Height of the surroundings (m)",surround_y_hint:"If the street lies higher or lower than the ground floor (a slope, a sloping drive), this moves the whole map up (+) or down (\u2212).",surround_pick:"Show and hide houses",surround_pick_hint:"Tap a house to hide or show it. Dashed yellow = hidden; NeonPlan hides your house and whatever stands on your plan (the garage, say) by itself.",surround_pick_hide:"Tap to hide",surround_pick_show:"Hidden \u2013 tap to show",cellar_window:"Cellar window",well:"Light well",well_hint:"This window lies below the ground: in 3D it gets a light well with a grate. Untick for none \u2013 e.g. where a path runs past outside.",well_rim:"Rim above the ground (m)",well_depth:"Depth from the wall (m)",sill_board:"Sill",sill_board_hint:"Automatic: a window board inside and a sill outside from a sill height of 30 cm; none for a window that sits directly on another one (transom light, split glass front).",cellar_window_hint:"Small and high up in the wall: 100 \xD7 50 cm, 25 cm under the ceiling. Below the ground it gets a light well with a grate in 3D.",hinge:"Hinge (seen from the room)",hinge_left:"Left",hinge_right:"Right",cover_entity:"Blind",door_cover:"Drive (motorised door or gate)",cover_position_entity:"Position sensor (live)",cover_position_invert:"Sensor counts the other way round (0 = open)",slat_invert:"Invert slats (0 = open)",blind_side_outside:"outside (roller shutter)",blind_side_inside:"inside (roller shade)",slat_invert_hint:"For venetian blinds whose integration reports the slats the other way round: the value is turned in 3D, in the quick menu and in the room panel \u2013 the one sent too.",contact_entity:"Contact",sensor_kind:"Sensor type",handle_entity:"Handle sensor",leaf_main:"Main leaf",leaf_second:"Second leaf",tilt_entity:"Tilt sensor",tilt_angle_entity:"Tilt angle sensor (\xB0, optional)",tilt_angle_max:"Angle that counts as fully tilted (\xB0)",tilt_angle_offset:"Offset: angle reported while closed (\xB0)",tilt_angle_invert:"The angle counts the other way round",door_shut:"Show closed without a sensor",door_angle:"Opening angle",door_angle_hint:"How far the door stands open in 3D: without a sensor always, with one as soon as it reports open. Default: half open without a sensor, fully open with one.",door_angle_default:"Default",door_shut_hint:"A door without a contact stands half open in 3D so it reads as a door. Ticked, it is drawn closed \u2013 front door, carport, side door.",contact_invert:"Invert contact",contact_invert_hint:"For sensors that report open and closed the other way round",entity_auto_none:"Automatic (none found)",entity_none:"None",entity_search:"Type to search \u2026",furniture_add:"Add furniture",furniture_search:"Search furniture \u2026",furniture_search_none:"Nothing found. Try another word.",lib_room_all:"All rooms",lib_recent:"Recently used",lib_favorites:"Favourites",lib_fav_add:"Add to favourites",lib_fav_remove:"Remove from favourites",lib_chip_electric:"Linkable",lib_chip_light:"Lights up",lib_chip_outdoor:"Outdoors",lib_more:"Show {n} more",lib_basic:"Basic",lib_sizes:"{n} sizes",lib_hint_room:"Suggested for the open room \u2013 switch above.",furniture_type:"Item",strip_tilt:"Tilt about its length (\xB0)",strip_rise:"Rise (\xB0)",strip_rise_hint:"The strip rises along its length, e.g. up the stairs or along a handrail (~35\u201340\xB0). Its height above the floor is then its middle.",strip_upright:"Upright",strip_upright_hint:"The strip stands on end: its length runs up from the height above the floor \u2013 along a door frame, as a light column. The tilt lays a lying strip against a slope (90\xB0 = its face points sideways).",rotate_left:"\u21BA 90\xB0",rotate_right:"\u21BB 90\xB0",height_m:"Height (m)",fridge_hint:"While a door sensor reports open, the door swings open in 3D. The screen on the right door shows pictures by rules like a TV \u2013 while that door is closed.",stairwell_hint:"A hole in this floor, for example above the staircase or for a gallery; from above you look through it. Across several rooms it is cut in each of them; several openings may overlap (for an L shape, for example). Stairs on the floor below that reach up here open the floor by themselves as well.",tool_hole:"Floor opening",tool_roof:"Roof",tool_energy:"Energy",tool_wall:"Wall",free_wall:"Wall",wall_length:"Length (m)",wall_thickness:"Wall thickness (m)",wall_height:"Height (m)",wall_height_full:"Full room height",wall_none:"No wall",wall_none_hint:"Leave this wall out altogether: for open floor plans whose rooms are one space but separate in Home Assistant.",edge_thickness:"Thickness (m)",wall_thickness_hint:"Thickness of this wall, e.g. 0.365 on a thick outer wall or 0.115 on a light partition. A wall between two rooms takes the thicker setting.",wall_thickness_reset:"Thickness as set for the house",wall_settings:"Wall settings",wall_colors_shown:"Wall colours show only in the homely styles \u2013 \u201C3D beside\u201D now shows \u201CHomely\u201D. In the 3D view: \u2699 \u2192 \u{1F3A8} Style.",wall_slope:"Sloping",wall_slope_hint:"Sloping wall: a height of its own at each corner, the top runs straight between them \u2013 a lean-to, a slope, clerestory windows on the tall side. Windows and doors stay under the top.",wall_slope_start:"Height at corner {n} (m)",wall_slope_end:"Height at corner {n} (m)",wall_n:"Wall {a}\u2013{b}",wall_part:"part {n}",wall_split_hint:"Split the wall here: the part gets a height of its own, e.g. 2.5 m next to 1.7 m in line",wall_split_at:"Split point from corner (m)",wall_join_hint:"Remove the split point: the part joins the one before it again",room_wall_hint:"A lower height turns the wall into a parapet or a counter. If two rooms share the wall, the lower setting applies. Windows and doors in it end at the wall height.",free_wall_hint:"A free-standing wall, e.g. a partition. Where it meets a room wall, the corner is mitred. Drag the handles to move its ends, drag the line to move the whole wall.",wall_pos_hint:"X and Y: the middle of the wall in the plan.",stairwell_outside:"This opening lies in no room and is therefore not cut. Move it into a room.",parking_entity:'Sensor "car present"',parking_vehicle:"Vehicle",parking_vehicle_none:"None",parking_no_pack:'No vehicle pack imported \u2013 vehicles come from the "Vehicles" pack (Furniture \u2192 Import furniture pack).',parking_scale:"Size (%)",parking_type_entity:"Vehicle type sensor (optional)",parking_types:"State \u2192 vehicle",parking_type_state:"State (e.g. van)",parking_add_type:"+ Mapping",parking_hint:'Without a sensor the vehicle always stands there. With one it appears as soon as the sensor reports "on", "home" or "present". A vehicle type sensor (e.g. from an AI camera analysis) picks the model: when its state matches a mapping \u2013 also as a word in the text \u2013 that vehicle is shown, otherwise the default one.',parking_too_tall:"The vehicle ({car} m) is taller than the room ({room} m).",robot_hint:"While the robot cleans in Home Assistant it drives lanes in 3D through the room it reports (a \u201Ccurrent room\u201D sensor, matched by room or area name), else through the room of its dock. The track is simulated \u2013 Home Assistant usually does not know the exact position. It drives back to the dock when it returns.",styles_title:"Styles",styles_hint:"For screens whose style is \u201CHouse plan\u201D (above all the panel on a wall tablet). Dashboard cards can also pick their own evening and night style.",facade_color:"Facade",wall_colors:"Wall colours",wall_colors_all:"All walls",wall_color_n:"Colour of wall {n}",wall_colors_hint:"Wall colours show in the homely styles. All walls at once on top, then each wall its own colour (blue frame = its own). The side in the next room is that room's.",color_reset:"Reset",split_3d:"3D beside",mount_below_hint:"Below 0 only outside the rooms: steps down to a sunken terrace or a light well.",side_open:"Open the sidebar",side_close:"Collapse",side_fold_hint:"Make the sidebar narrow \u2013 more room for the floor plan",side_details:"Details of the selection",side_pin:"Pin",side_pinned:"Pinned",side_pin_hint:"Pinned, the sidebar stays open; otherwise it folds away beside the 3D view while nothing is selected",split_3d_hint:"Live 3D next to the plan: drag and turn furniture and devices there \u2013 with undo, saved with the plan",bin_from:"Glow from (hour, the day before)",bin_until:"until (hour, on pickup day)",bin_out_hint:'Optional: on while the bin stands outside (input_boolean, switch or binary sensor). It then stops glowing and its tag says "put out \u2713"; a tap on the bin switches a helper or switch. A nightly automation turns it back off.',bin_days_always:"always",bin_tags_hint:'For all bins. Bins without a tag still show in "Today in the household" and show their pickups when tapped.',hh_service2_entity:"Second service (e.g. dock)",hh_service2_min:"Second due at (\u2264 percent or days)",hh_notes:"Pinboard (text helper)",hh_notes_hint:'A text helper (input_text) or sensor whose text stands in "Today in the household" \u2013 separate several lines with |. Automations write into it ("parcel is in the garage"), the card shows it.',hh_calendars:'Calendars in "Today in the household"',names3d:"Names",garage_kind:"Kind of door",garage_sectional:"Sectional door (runs in sections under the ceiling)",garage_tilt:"Up-and-over door (one leaf swings out and up)",names3d_hint:"Show or hide the room names in the 3D pane (only here in the editor, on this device)",room_label_move:"Move the name where it covers no other (double tap: back to the middle) \u2013 in the plan and in 3D",room_label_reset:"Name back to the middle of the room",label_scale:"Size of the room names in 3D",label_scale_hint:"Smaller where many small rooms lie side by side; bigger for a wall tablet seen from afar.",hh_calendars_hint:"Today's entries of the chosen calendars stand on the card, all-day ones first, then by time; ended ones drop off, one starting within the hour glows amber (Household Pro).",door_lock:"Smart lock",door_lock_hint:"The door's lock (Nuki, Aqara \u2026): a pin at the door shows locked or open, a tap locks or unlocks.",garage_pulse_hint:"A switch or button as the drive: a tap on the door gives it a pulse (a switch is turned on, a button pressed); whether the door is open comes from the contact.",editor_floor:"Editor's start floor",editor_floor_auto:"First of the list",editor_floor_hint:"The floor the editor opens with.",hh_moisture:"Plant (plant.*) or moisture sensor",hh_moisture_min:"Thirsty below (%)",hh_remaining:"Time left (sensor)",hh_door:"Door sensor",hh_fridge_door:"Door sensor",hh_appliance_hint:'While it runs, its pin shows the time left; afterwards "Done!" until the door opens or it runs again.',hh_door_alarm:"Warn after (minutes open)",hh_service_entity:"Consumable / service (sensor)",hh_service_min:"Due at (\u2264 percent or days)",hh_service_hint:'E.g. a filter, salt or rinse aid: a binary sensor (on = due), a number (percent or days left) or a date. When it is due the item glows yellow and shows in "Today in the household".',sign_text:"Text",sign_entity:"Show the value of (optional)",sign_entity_hint:'With a value, it stands behind the text \u2013 or where the text says {}, for example "Diesel {}".',sign_hint:"Split two lines with |. Linked to a light or switch, the sign only glows while it is on \u2013 a coloured light sets its colour. With nothing linked it always glows.",tech_mount:"Mounting",ap_status:"Status (connection, state)",ap_clients_sensor:"Sensor: connected clients",ap_hint:"The ring glows blue while the access point is there and red when it is gone \u2013 its symbol then shows too. Diagnostic entities (UniFi's, for example) are offered here as well.",heater_entity:"Device (water_heater, thermostat or switch)",heater_temp:"Sensor: water temperature (optional)",heater_hint:"The tank glows warm while it heats (thermostat heating, switch on or power above the threshold) and shows the water temperature \u2013 from the sensor or from the device itself.",fan_entity:"Fan (fan entity)",fan_hint:"The light above switches the lamp. With a fan its blades turn with its speed, and it gets a symbol of its own beside it: a tap switches it, a long press sets the speed.",gang_count_switch:"Buttons in the frame",gang_count_socket:"Sockets in the frame",socket_kind:"Kind",socket_indoor:"Indoor",socket_outdoor:"Outdoor socket with lid",gang_switch:"Button switches",gang_socket:"Socket switches",gang_switch_hint:"Every button gets its own entity (a light, a switch, a fan) and glows while it is on \u2013 a light in its colour. A tap switches it; with several buttons a small menu opens.",gang_socket_hint:"Every socket gets its own entity (the relay, the smart plug) and, if you like, a power sensor; it glows green while it is on. The same entity may sit on several sockets \u2013 two sockets on one relay.",bin_shape:"Shape",bin_hint:'The bin glows from the set hour the day before until the hour on pickup day (for all bins); its pin says "Today" or "Tomorrow", a tap on the bin shows its next pickups. A calendar (e.g. from Waste Collection Schedule) is searched for the words of its waste; a sensor can give the days to the pickup or its date.',mailbox_shape:"Shape",mailbox_entity:"Post sensor (flap or flag)",mailbox_hint:'With a flag (e.g. an input_boolean "post" set by an automation) the mailbox glows while it is on. With a flap and an emptying door it glows when post came in after it was last emptied.',pro_name_household:"Household Pro",household_teaser_mail:"With Household Pro the mailbox glows as soon as post is in it \u2013 until it is emptied.",awning_cover:"Awning (cover)",motor_cover:"Motor (cover)",curtain_side:"Opens to",motor_time:"Run time (s)",motor_invert_hint:"For covers that report 100 % while the curtain is closed or the screen is down.",awning_time:"Run time fully out (s)",awning_position:"Position sensor (optional)",awning_invert:"Reverse direction",awning_invert_hint:"For covers that report 100 % while the awning is in.",awning_kind:"Kind",awning_hint:"Width = the awning along the wall, depth = its projection fully out; the back of the frame goes against the house wall, height above the floor is the cassette's underside. If the cover reports its position while it runs, the awning runs out slowly in 3D; if it only says opening/closing, it moves along at the run time.",energy_devices:"Devices",energy_only_note:"\u26A1 Energy: only solar fields and energy devices can be moved here; rooms and furniture are locked.",energy_devices_hint:"Meter, inverters, home batteries, wallboxes and the grid connection are added here: on the floor chosen above, movable in the plan. With a power sensor they show their watts; the meter takes the grid sensor, a string picks its inverter. Several inverters and batteries (say a balcony plant on top) work too: each gets its own sensor.",solar_fields:"Solar fields",solar_hint:"Put modules on the roof: they lie in the slope of the roof face; on a flat roof they stand on frames. Drag a field in the plan to move it.",solar_no_roof:"Solar fields need a roof: a gable or flat roof under Settings, or roof sections here in the Roof tool.",solar_face_gone:"roof face missing",solar_summary:"{n} modules \xB7 {kwp} kWp",solar_add:"Solar field",solar_field:"Solar field",solar_face:"Roof face",solar_rows:"Rows",solar_cols:"Modules per row",solar_portrait:"Portrait",solar_landscape:"Landscape",solar_u:"Distance from the edge (m)",solar_v:"Distance from the eave (m)",solar_tilt:"Tilt of the frames (\xB0)",solar_flip:"Lean the other way",solar_partial:"only {n} of {total} fit on the face",solar_form_hint:"Modules that would reach beyond the roof face are left out. \u201CFill face\u201D puts as many modules on the roof as fit. kWp counted with 400 W per module.",solar_fit:"Fill face",solar_ground:"Free-standing (garden, garage roof \u2026)",solar_add_ground:"Free-standing",solar_base:"Height of the surface (m, 0 = ground)",solar_add_wall:"On a wall",solar_wall:"Wall",solar_wall_free:"free-standing",solar_v_wall:"Height above the floor (m)",solar_tilt_wall:"Tilt away from the wall (\xB0, 90 = canopy)",solar_flip_wall:"Standing off at the bottom instead of the top",solar_rotation:"Rotation (\xB0)",solar_name:"Name",solar_name_hint:"e.g. string 1 south",solar_module_w:"Module width (m)",solar_module_h:"Module height (m)",solar_wp:"Module power (Wp)",solar_string:"String",solar_strings:"Strings",solar_string_none:"No string",solar_string_new:"New string",solar_string_n:"String {n}",solar_string_name:"Name of the string",solar_string_entity:"PV power of the string",solar_string_inverter:"Connected to (inverter or battery)",solar_string_inverter_none:"No inverter chosen",inverter_strings:"Strings on this inverter: {names}",inverter_strings_none:"No string on this inverter yet \u2013 assign it at a solar field under String \u203A Inverter.",solar_string_inverter_missing:"No inverter in the plan yet (add one below under Devices)",solar_string_hint:"Fields in the same string belong together, also on different roofs (e.g. 5 modules on the house and 5 on the garage). Sensor and inverter count for the whole string.",solar_string_sum:"{fields} fields \xB7 {n} modules \xB7 {kwp} kWp",solar_face_size:"Roof face {w} \xD7 {h} m (along the eave \xD7 up the slope)",solar_cols_hint:"One number for rows of equal length, or a list for rows of their own: \u201C4, 4, 3\u201D (from the eave).",solar_look_black:"Full black",solar_look_blue:"Blue",solar_pick:"Modules on/off one by one",solar_pick_all:"All on again",solar_pick_hint:"Tap a module in the plan to take it away or put it back. Removed ones are dashed.",solar_entity:"PV power of this field (e.g. its string)",solar_main:"Main roof",solar_section:"Section {n}",solar_flat:"flat roof",grid_point_hint:"Here the grid cable ends: at the handover point to the utility, e.g. at the end of the driveway. Movable in the plan; without a grid connection the cable ends at the edge of the outdoor areas.",unfix:"Release",fix_hint:"Fixed: cannot be moved by accident any more (key L, right-click or long press)",fixed_drag_hint:"\u{1F512} Fixed \u2013 release it first to move it (lock in the form, right-click or key L)",fixed_delete_confirm:"This item is fixed. Delete it anyway?",lock_plan_hint:"Lock the floor plan: rooms, walls, doors, windows and outdoor areas cannot be moved by accident. Furniture and devices stay free.",ctx_rotate:"Turn 90\xB0",devices_placed_in:"in {room}",devices_narrow:"{n} more \u2013 narrow the search",climate_temperature:"Temperature",climate_humidity:"Humidity",climate_co2:"CO\u2082",climate_hint:"These sensors count for the heatmap and the room panel. \u201CAutomatic\u201D takes the sensors of the area and the ones placed in the room, but no device temperatures (3D printer, heat pump, flow \u2026).",plan_locked:"Floor plan locked",plan_lock:"Lock floor plan",plan_unlock:"Unlock floor plan",marker_show:"Marker in 3D",marker_show_hint:"Automatic follows the None / Important / All switch of the 3D view. Always show, Only while active (on, open, detected) and Hide apply regardless (except with None).",marker_show_auto:"Automatic",marker_icon:"Own symbol (Material Design icon)",device_name:"Own name (optional)",show_name:"Show the name under the marker in 3D",device_name_hint:'A name for the plan only, e.g. "Island accent light" \u2013 the entity in Home Assistant stays as it is.',floor_turn:"Turn 90\xB0",floor_shift_all:"Take every floor along (whole house)",floor_shift_all_hint:"Shift and turn act on every floor with the roof sections, outdoor areas, cables, meter and hologram \u2013 the whole house moves as one.",floor_turn_hint:"Turns everything on the floor by 90\xB0 clockwise about the middle of its rooms \u2013 when a floor was drawn the wrong way round. Three times = 270\xB0.",marker_icon_hint:"The name of a Material Design icon as in Home Assistant, e.g. mdi:thermometer or mdi:water-alert. Empty = the symbol of the device kind.",screen_pictures:"Pictures by state",screen_pictures_hint:`The state or an attribute of the entity is compared (e.g. a TV's app_name). A value matches when it is equal or contained in the text ("youtube" matches "com.google.android.youtube.tv"); "*" = always. The first matching rule wins. Pictures are stored scaled to 512 px; a picture URL or a camera works too \u2013 a camera's live picture is refreshed every 5 seconds while shown. Without a matching rule the screen shows the media player.`,picture_state:"is or contains \u2026 (e.g. netflix)",picture_state_of:"State",picture_attribute:"Compare the state or an attribute",picture_pick:"Choose picture \u2026",picture_change:"Change picture \u2026",picture_url:"or picture URL",picture_add_value:"+ Value",picture_reuse:"Use a stored picture",picture_camera:"or a camera (live picture) \u2026",picture_camera_none:"No camera",screen_bg:"Screen behind the picture",screen_bg_black:"Dark",screen_bg_white:"White",picture_add_entity:"+ Another entity",picture_current:"now: {value}",picture_matches:"\u2713 matches now \u2013 this picture shows",stairs_hint:"The stair rises towards the back (away from the marked front edge) and opens the ceiling of the floor above.",stairs_u_hint:"The U-stair rises from the marked front edge towards the back, turns at the landing and comes back up on the other side. \u201CMirror\u201D turns it the other way. It opens the ceiling of the floor above.",energy_meter:"Meter",energy_hub:"Cable hub",energy_hub_point:"Cables meet at a point of their own",energy_hub_point_hint:"Energy Pro: all cables run to this point (e.g. the house board) instead of the meter \u2013 handy when the meter stands at the grid connection.",energy_hub_set:"Set the point in the plan",energy_hub_tap:"Tap the plan where the cables meet.",energy_grid:"Grid (W, + = import)",energy_solar_sensor:"Solar production (W)",inverter_power_hint:"The PV power of the modules (e.g. \u201CPV power\u201D), not the inverter's output power \u2013 that reads 0 while the battery charges. Without a sensor the strings' power counts.",energy_battery_sensor:"Battery power (W, + = discharging)",energy_battery_soc:"Battery charge (%)",energy_tariff_sensor:"Tariff (e.g. \u20AC/kWh)",energy_gas_meter:"Gas meter",energy_water_meter:"Water meter",energy_meters_hint:`Energy Pro: the house card shows how much gas and water were used today \u2013 from the meters' statistics (a counter, e.g. in m\xB3). "Take over from the energy dashboard" fills both too.`,energy_invert:"Invert sign",energy_hint:"Consumers are placed devices with a power sensor (W) \u2013 the sensor itself or one of the same device.",energy_balance:"Energy balance",energy_balance_hint:"Grid, solar and battery come from the devices in the plan: meter, inverter and home battery. Here you can choose other sensors, flip signs and set the house consumption.",energy_consumption_sensor:"House consumption (W, else from the balance)",energy_import_prefs:"Take over from the energy dashboard",energy_import_done:"{n} sensors taken over \u2013 please check the signs.",energy_import_none:"No matching power sensors (W) were found in the energy dashboard \u2013 please choose them by hand.",energy_import_failed:"Home Assistant's energy dashboard is not set up.",presence_hint:"Room sensor per person (e.g. ESPresense, Bermuda): its state names the room or area.",presence_sensor:"Room sensor",no_persons:"There are no people in Home Assistant.",diag_title:"Local diagnostics",diag_invite:"Local diagnostics collects where NeonPlan stutters and which errors occur. The data stays in this installation; no reports are sent to a server.",diag_invite_look:"Have a look",diag_invite_later:"Not now",diag_menu:"Diagnostics",diag_intro:"Voluntary and local only: when you switch it on, NeonPlan collects small statistics inside your installation. No reports are sent to a server.",diag_sent_head:"What is collected:",diag_sent:"the versions of NeonPlan, Home Assistant and Python, the language, the installed packs, counts from the plan (floors, rooms, furniture, linked devices, cameras), device type, browser and system of the screens with frame rate and graphics class, how often each view was opened, and NeonPlan's error messages without names and addresses.",diag_never_head:"What is not collected:",diag_never:"names, entities, areas, the shape of your floor plan, IP addresses, your Home Assistant installation's id, user names and credentials.",diag_voluntary:'You can switch it off again at any time. "Delete local data" removes the stored data at once.',diag_switch:"Collect local diagnostics",diag_view:"View data",diag_view_head:"Local diagnostics data",diag_view_hint_on:"This data is only stored locally. No reports are sent to a server.",diag_view_hint_off:"Switched off: no data is collected. This is how the local statistics would look.",diag_delete:"Delete local data",diag_delete_confirm:"Delete the locally stored diagnostics data and stop collecting?",diag_deleted:"Deleted. Collection is off.",diag_delete_failed:"The local data could not be deleted. Please try again later.",diag_unavailable:"This setting is available after a restart of Home Assistant."};rl(Wu);function al(r){let t=r?.parts.find(e=>e.spin==="y"||e.spin==="z");return t?t.spin:null}var Vu=[],ks=new Map,ll=0,Qi=new Map,dl=new Map;function pn(r,t){Qi.get(r)!==(t||void 0)&&(Qi.delete(r),t&&Qi.set(r,t),dl=new Map([...Qi.values()].flatMap(e=>Object.entries(e).map(([n,i])=>[Te("plan",n),i]))))}function Ms(r){Vu=r,ks=new Map(r.flatMap(t=>t.items.map(e=>[Te(t.id,e.id),e]))),ll++}function cl(){return ll}function Te(r,t){return`pack:${r}:${t}`}function he(r){return r.startsWith("pack:")}function Ve(r){return he(r)?r.endsWith(":curtain_motor")?"curtain":r.endsWith(":screen_roll")?"screen":null:null}function pl(r){return he(r)?lt(r)?.family==="sensor"||/:(\w+_sensor|door_contact|presence_mmwave)$/.test(r):!1}function ye(r){return r==="robot_vacuum"||he(r)&&r.endsWith(":robot_vacuum")}function hl(r){return he(r)&&/:(heat_pump_indoor|gas_boiler|buffer_tank|water_heater)$/.test(r)}var Nu={"mastershort.living_basics":"mastershort.living","mastershort.kitchen_basics":"mastershort.kitchen","mastershort.bedroom_basics":"mastershort.bedroom","mastershort.bath_basics":"mastershort.bath"};function ul(r){return lt(r)?.parts.find(t=>t.screen)}function Ji(r){let t=lt(r);if(!t)return!1;let[e,n,i]=t.size;return t.parts.some(o=>{if(!o.screen)return!1;let[s,a]=[o.w*e,o.d*n,o.h*i].sort((l,c)=>c-l);return s>=.06&&a>=.06})}function lt(r){if(!he(r))return;let t=ks.get(r)??dl.get(r);if(t)return t;let[,e,...n]=r.split(":"),i=Nu[e];return i?ks.get(`pack:${i}:${n.join(":")}`):void 0}function Hn(r){return!!lt(r)?.fixed_size}function Ct(r){return xe[r]??lt(r)?.size??[.6,.6,.8]}function hn(r){return wl.has(r)||!!lt(r)?.electric||!!lt(r)?.light}function $e(r,t){return r.name.en??Object.values(r.name)[0]??r.id}var Bu={architecture:"Architecture & Fit-out",balcony:"Balcony & Small Spaces",bath:"Bathroom",cabinet_kit:"Cabinets & Shelves \u2013 Kit",deco:"Decor & Plants",dining_hall:"Dining Room & Hallway",fun_halloween:"Fun Pack: Halloween",fun_winter:"Fun Pack: Winter & Christmas",fun_pets:"Fun Pack: Pets",bedroom:"Bedroom",cinema:"Home Cinema & Hi-Fi",exclusive:"Exclusive: Smart Fridge",fitness:"Fitness",garage:"Garage & Workshop",garden:"Garden & Terrace",kids:"Kids' Room",kitchen:"Kitchen",living:"Living Room",office:"Office & Gaming",pets:"Pets",smarthome:"Smart Home & Tech",stairs:"Stairs & Railings",utility:"Utility & Building Services",vehicles:"Vehicles",starter:"Starter Pack",pro_auto:"Pro: Car Pro",pro_timetravel:"Pro: Time travel",pro_pool:"Pro: Pool Pro",pro_camera:"Pro: Camera Cockpit",pro_energy:"Pro: Energy Pro",pro_screens:"Pro: Live Screens",pro_sound:"Pro: Sound & Cinema",pro_weather:"Pro: Weather Outside",pro_heat:"Pro: Heat Pro",pro_household:"Pro: Household Pro",frames:"Digital Picture Frames",homelab:"Homelab & Workshop",hobby:"Hobby & Music",workshop:"Workshop & Machines",announce:"Module: Announcements",voice_answers:"Module: The house answers",window_watch:"Module: Window watch",leave_check:"Module: Leave check",pro_stairs:"Furniture workshop: Stair kit",pro_kitchen:"Furniture workshop: Kitchen kit"};function Wt(r,t){let e=r.id.replace(/^mastershort\./,""),n=e.endsWith("_sample"),i=Bu[n?e.slice(0,-7):e];return i?n?`${i} \u2013 Sampler`:i:r.name}var ju=.005;function Vt(r,t){let e=lt(t.type);if(t.mount_y!=null)return t.mount_y;let n=vl(t,r.height);if(n!==null)return n;if(t.type==="lamp_wall")return fl;if(ml.has(t.type))return Math.max(0,r.height-gl(t.type,t.h));if(t.type==="led_strip"){let i=r.rooms.find(s=>s.points.length>=3&&B([t.x,t.z],s.points)),o=typeof i?.ceiling_height=="number"&&i.ceiling_height>0?i.ceiling_height:r.height;return Math.max(0,o-.04-Math.max(.02,t.h))}switch(e?.mount){case"surface":return xs(r,t)+bl(r,t.x,t.z,t.h);case"wall":return e.wall_y??1;case"ceiling":return Math.max(0,r.height-t.h-ju);default:return e?xs(r,t):_l(t)||xs(r,t)}}function xs(r,t){let e=r.rooms.filter(n=>n.points.length>=3);return!e.length||e.some(n=>B([t.x,t.z],n.points))?0:Xi(r,t.x,t.z)}var $l=["auto","none","inside","outside"],xl=["always","active","no_power","never"],kl=["gable","hip","halfhip","pyramid","mansard","pent","flat","parapet"],Ml=["gable","hip","halfhip"],eo={field:null,size:1,right:0,up:0},Sl=["navigate","more_info","service","fire_dom_event"];var ri={cat:["orange","tabby","black","white","grey","calico","cream"],dog:["golden","cream","brown","black","white","grey"],rabbit:["white","grey","brown","black","cream"]},Pl=["dachshund","pug","terrier","labrador","shepherd"];function Ss(r,t,e){return r?t?!!e.lock_plan:!!r.locked:!1}var El=["rain","snow","fog","clouds","lightning","sky"],Ps=["rain","snow","clouds","lightning","sky"],Es=["lawn","terrace","path","driveway","pool","bed","wild","hedge","fence","pergola","balcony"],Is={lawn:.012,terrace:.12,path:.02,driveway:.02,pool:-.25,bed:.15,wild:.03,hedge:1.2,fence:1,pergola:2.2,balcony:.02};function Ne(r){return r==="hedge"||r==="fence"||r==="pergola"}function ai(r){return(r.outdoor??[]).filter(t=>t.area_id&&t.points.length>=3&&!Ne(t.type)).map(t=>({id:t.id,name:(t.name??"").trim(),area_id:t.area_id??null,points:t.points,floor_material:"wood",outdoor:!0,panel:t.panel,hidden:t.hidden,no_state:t.no_state}))}function As(r){return[...r.rooms,...ai(r)]}function Il(r,t){let e=Math.abs(Pt(t.points)),n=As(r).filter(i=>i.id!==t.id&&i.points.length>=3&&(t.outdoor&&!i.outdoor?!0:Math.abs(Pt(i.points))<e-.01));return(i,o)=>B([i,o],t.points)&&!n.some(s=>B([i,o],s.points))}var Al=["x","-x","z","-z"];function Ku(r,t,e){let n=r.slope??0;if(!n||r.type==="pool")return 0;let i=r.slope_dir??"x",o=(c,d)=>i==="x"?c:i==="-x"?-c:i==="z"?d:-d,s=1/0,a=-1/0;for(let[c,d]of r.points){let p=o(c,d);s=Math.min(s,p),a=Math.max(a,p)}if(a-s<1e-6)return 0;let l=Math.min(1,Math.max(0,(o(t,e)-s)/(a-s)));return n*l}function Rs(r,t,e,n){return Fl(r,t)+Is[t.type]-Uu(r,t,e,n)}var Ts=-.2,Zi={set:!1,level:Ts};function Rl(r){let t=r?.settings.terrain??null;Zi={set:t?.level!=null,level:t?.level??Ts}}function Fs(r,t){return Zi.level}function Tl(r){return r.elevation>.3?0:Zi.set?Zi.level-r.elevation:Ts}function Fl(r,t){return Tl(r)+(t.offset??0)}function Uu(r,t,e,n){return t.type==="pool"?0:Ku(t,e,n)}function Xi(r,t,e){let n=(r.outdoor??[]).filter(o=>!Ne(o.type)&&o.type!=="pool"&&B([t,e],o.points)),i=[...n].reverse().find(o=>o.cut)??n[0];return i?Rs(r,i,t,e):Tl(r)}var zl=["swing","double","slide"];function Ol(r){if(r.type!=="fence"||!r.gates?.length)return[];let t=r.points.length,e=[];for(let n of r.gates){if(n.edge<0||n.edge>=t||r.open&&n.edge===t-1)continue;let i=r.points[n.edge],o=r.points[(n.edge+1)%t],s=Math.hypot(o[0]-i[0],o[1]-i[1]);if(s<.4)continue;let a=Math.min(Math.max(.3,n.width),s-.1),l=Math.min(Math.max(a/2+.05,n.at),s-a/2-.05);e.push({gate:n,p:i,q:o,s0:l-a/2,s1:l+a/2})}return e}var Hl=["filter","backwash","rinse","waste","recirculate","closed"];function Ll(r,t){return Fl(r,t)+(t.above?no(t):Math.min(2,Math.max(-.3,t.rim??.06)))}function zs(r){return r.depth&&r.depth>=.3?Math.min(5,r.depth):r.above?no(r):1.5}function Os(r,t){return t.above?!1:(r.outdoor??[]).some(e=>e!==t&&e.type!=="pool"&&!Ne(e.type)&&!e.cut&&e.points.length>=3&&t.points.every(n=>B(n,e.points)))}function Dl(r,t){return!t.above&&!Os(r,t)?Hs(r,t)-.05:Ll(r,t)-zs(t)}function Hs(r,t){return Ll(r,t)-.15}function no(r){return r.height&&r.height>.3?r.height:1.2}function io(r,t,e,n,i){let o=v=>Math.round(v*1e3)/1e3,s=n-t,a=i-e,l=(t+n)/2,c=(e+i)/2;if(r==="rect")return[[t,e],[n,e],[n,i],[t,i]];let d=40;if(r==="round"){let v=Math.min(s,a)/2;return Array.from({length:d},(g,w)=>[o(l+v*Math.cos(w/d*Math.PI*2)),o(c+v*Math.sin(w/d*Math.PI*2))])}let p=s>=a,u=(p?a:s)/2,h=Math.max(0,(p?s:a)/2-u),f=[],_=d/2;for(let v=0;v<2;v++){let g=v===0?1:-1;for(let w=0;w<=_;w++){let y=-Math.PI/2+w/_*Math.PI+(v===0?0:Math.PI),x=g*h+u*Math.cos(y),M=u*Math.sin(y);f.push(p?[o(l+x),o(c+M)]:[o(l+M),o(c+x)])}}return f}var Gu={meter:null,grid:null,grid_invert:!1,solar:null,battery:null,battery_invert:!1,battery_soc:null,consumption:null,tariff:null},Cl=["wood","oak","tiles","carpet","stone","concrete"],Wl={type:"none",pitch:35,overhang:.4},qu={wall_exterior:.24,wall_interior:.12,grid:.05,north:0,roof:{...Wl}};function Ls(r,t,e){return{id:r,name:t,elevation:e,height:2.5,cut_height:1.15,rooms:[],openings:[],furniture:[],placements:[],background:null,outdoor:[],walls:[],ha_floor:null}}var Yu=2.75;function to(r,t){if(t!=null&&Number.isFinite(t))return Math.round(t*Yu*100)/100;let e=r.reduce((n,i)=>!n||i.elevation>n.elevation?i:n,null);return e?Math.round((e.elevation+e.height+.25)*100)/100:0}function Vl(r,t,e){let n=r.map(p=>({...p})).sort((p,u)=>p.elevation-u.elevation),i=n.findIndex(p=>p.id===t),o=i+e;if(i<0||o<0||o>=n.length)return null;let s=n[Math.min(i,o)],a=n[Math.max(i,o)],l=p=>Math.round(p*100)/100,c=a.elevation-(s.elevation+s.height);if(c>.6)return a.elevation=l(s.elevation+s.height+.25),n.sort((p,u)=>p.elevation-u.elevation);let d=s.elevation;return a.elevation=d,s.elevation=l(d+a.height+Math.max(0,c)),n.sort((p,u)=>p.elevation-u.elevation)}function Nl(r,t,e){if(t!=null&&Number.isFinite(t)){let n=r.map(e).filter(i=>i!=null&&Number.isFinite(i));if(n.length&&n.every(i=>i<t))return to(r,null)}return to(r,t)}function Bl(r,t,e){let n=r.rooms.flatMap(a=>a.points.map(l=>l[0])),i=r.rooms.flatMap(a=>a.points.map(l=>l[1])),o=n.length?Math.ceil(Math.max(...n))+1:0,s=i.length?Math.floor(Math.min(...i)):0;return t.map((a,l)=>{let c=o+l%3*4.5,d=s+Math.floor(l/3)*3.5;return{id:e(),name:a.name,area_id:a.area_id,points:[[c,d],[c+4,d],[c+4,d+3],[c,d+3]],floor_material:"wood"}})}function oo(r,t,e=0){let n=r.rotation*Math.PI/180,[i,o]=t,s=r.w/2+e,a=r.d/2+e;return[r.x+i*s*Math.cos(n)-o*a*Math.sin(n),r.z+i*s*Math.sin(n)+o*a*Math.cos(n)]}function jl(r,t,e,n){let i=r.rotation*Math.PI/180,o=Math.cos(i),s=Math.sin(i),[a,l]=t,c=r.x-a*(r.w/2)*o+l*(r.d/2)*s,d=r.z-a*(r.w/2)*s-l*(r.d/2)*o,p=e[0]-c,u=e[1]-d,h=g=>Math.max(.1,Math.round(g/n)*n),f=h((p*o+u*s)*a),_=h((-p*s+u*o)*l),v=g=>Math.round(g*1e3)/1e3;return{x:v(c+a*(f/2)*o-l*(_/2)*s),z:v(d+a*(f/2)*s+l*(_/2)*o),w:v(f),d:v(_)}}var so=["lamp_ceiling","lamp_downlight","lamp_spot","lamp_panel","lamp_pendant","lamp_floor","lamp_table","lamp_wall","led_strip","lamp_uplight","lamp_bollard","lamp_garden","radiator","ac_unit","sofa","sofa_l","sofa_u","armchair","stool","coffee_table","tv_board","tv_wall","sideboard","shelf","plant","rug","table","table_round","chair","bench","corner_bench","bar_stool","kitchen","kitchen_wall","kitchen_tall","island","worktop","sink","stove","dishwasher","fridge","bed","bunk_bed","nightstand","wardrobe","dresser","bathtub","shower","wc","washbasin","washer","dryer","desk","office_chair","tall_cabinet","coat_rack","stairs","stairs_u","robot_vacuum","inverter","home_battery","wallbox","meter","grid_point","pool_pump","pool_filter","pool_heat_pump","pool_dosing","pool_valve","parking","fridge_smart","stairwell","awning","waste_bin","mailbox","wall_switch","wall_socket","lamp_fan","wifi_ap","water_heater","neon_sign"],ro={lights:["lamp_ceiling","lamp_downlight","lamp_spot","lamp_panel","lamp_pendant","lamp_fan","lamp_floor","lamp_uplight","lamp_table","lamp_wall","led_strip","lamp_bollard","lamp_garden"],living:["sofa","sofa_l","sofa_u","armchair","stool","coffee_table","tv_board","tv_wall","sideboard","shelf","plant","rug","neon_sign"],dining:["table","table_round","chair","bench","corner_bench","bar_stool"],kitchen:["kitchen","kitchen_wall","kitchen_tall","island","worktop","sink","stove","dishwasher","fridge"],sleeping:["bed","bunk_bed","nightstand","wardrobe","dresser"],bath:["bathtub","shower","wc","washbasin","washer","dryer"],work:["desk","worktop","office_chair","tall_cabinet","coat_rack","radiator","ac_unit","stairs","stairs_u","robot_vacuum"],vehicles:["parking"],outdoor:["awning"],household:["waste_bin","mailbox"],switches:["wall_switch","wall_socket","wifi_ap","water_heater"]},Rt=["pool_pump","pool_filter","pool_heat_pump","pool_dosing","pool_valve"],Kl=.3,Fe=["meter","inverter","home_battery","wallbox","grid_point"],ao=new Set(["lamp_ceiling","lamp_fan","lamp_downlight","lamp_spot","lamp_panel","lamp_pendant","lamp_floor","lamp_uplight","lamp_table","lamp_wall","led_strip","lamp_bollard","lamp_garden"]),fl=1.75;function ke(r){if(["lamp_pendant","lamp_fan","stairwell","parking"].includes(r.type)||Ds.has(r.type))return!1;let t=lt(r.type);return!(t?.mount==="ceiling"&&t.light&&t.light!=="panel")}var ml=new Set(["lamp_downlight","lamp_spot","lamp_ceiling","lamp_panel"]);function gl(r,t){return r==="lamp_spot"?Math.max(.06,t)+.008:r==="lamp_ceiling"||r==="lamp_panel"?Math.max(.02,t)+.005:.02}var Ds=new Set(["stairs","stairs_u"]);function Ul(r,t,e){let n=Math.max(4,Math.round(e/.18)),i=Math.floor(n/2)+1,o=i-1,s=n-i,a=Math.min(.12,r*.06),l=(r-a)/2,c=Math.min(l,t*.45),d=(t-c)/o;return{n,k:i,steps1:o,steps2:s,gap:a,fw:l,landing:c,run:d,rise:e/n}}function Kt(r){return ao.has(r)||!!lt(r)?.light}var Qu=new Set(["table","table_round","coffee_table","desk","nightstand","sideboard","dresser","kitchen","island","worktop","tv_board","dishwasher","washer","dryer"]);function Cs(r,t,e,n=0){let i=zt(r.points),o=i.x1-i.x0-2*n,s=i.z1-i.z0-2*n,a=[];for(let l=0;l<t;l++)for(let c=0;c<e;c++){let d=[Math.round((i.x0+n+o/e*(c+.5))*1e3)/1e3,Math.round((i.z0+n+s/t*(l+.5))*1e3)/1e3];B(d,r.points)&&a.push(d)}return a}function Ln(r,t,e){let n=s=>Math.round(s*1e3)/1e3,[i,o]={right:[1,0],down:[0,1],left:[-1,0],up:[0,-1]}[e];return[n(r[0]+i*t),n(r[1]+o*t)]}function Gl(r,t){return t&&t!=="none"?{state_entity:t}:{state_entity:r.state_entity2&&r.state_entity2!=="none"?r.state_entity2:null,state_entity2:null}}function _l(r){switch(r.type){case"home_battery":return r.variant==="wall"?.5:0;case"kitchen_wall":return 1.45;case"tv_wall":return Math.max(0,1.3-r.h/2);case"neon_sign":return Math.max(0,1.6-r.h/2);case"radiator":return .12;case"ac_unit":return 2.05;case"awning":return 2.3;case"mailbox":return r.variant==="bank"?.75:r.variant==="pole"||r.variant==="pillar"||r.variant==="parcel"?0:1;case"wall_switch":return 1.05;case"wall_socket":return r.variant==="outdoor"?.5:.3;case"inverter":return 1.1;case"wallbox":return 1;case"meter":return .4;default:return 0}}var yl=.04,Ju=1.2;function bl(r,t,e,n=0){let i=0;for(let o of r.furniture)!(Qu.has(o.type)||lt(o.type)?.surface)||!B([t,e],Xt(o))||o.type==="worktop"&&n>0&&o.h-yl>=Ju&&n<=o.h-yl-.02||(i=Math.max(i,o.h));return i}function lo(r){let t=r.split(/[,;\n]/).map(e=>e.trim()).filter(Boolean).slice(0,12);return t.length?t:void 0}var ql=new Set(["wall_switch","wall_socket"]),co=4;function Yl(r){let t=(r.gangs??[]).slice(0,co);return t.length?t:[{entity:null}]}function Ql(r){return Math.round((.085+.071*(Math.max(1,Math.min(co,r))-1))*1e3)/1e3}var Jl=new Set(["wifi_ap","water_heater"]),Xl={"wifi_ap:":[.2,.2,.04],"wifi_ap:wall":[.16,.04,.16],"water_heater:":[.56,.56,1.5],"water_heater:wall":[.5,.27,.8]};function vl(r,t){return r.type==="wifi_ap"?r.variant==="wall"?2.1:Math.max(0,t-r.h):r.type==="water_heater"?r.variant==="wall"?1.1:0:null}var wl=new Set([...ao,"radiator","ac_unit","awning","robot_vacuum","inverter","home_battery","wallbox","meter","pool_pump","pool_heat_pump","pool_dosing","tv_board","tv_wall","neon_sign","desk","fridge","fridge_smart","stove","kitchen_tall","dishwasher","washer","dryer","kitchen","island","sink"]),xe={sofa:[2.2,.9,.82],sofa_l:[2.6,1.8,.82],sofa_u:[3,2.2,.82],armchair:[.85,.85,.8],table:[1.6,.9,.75],chair:[.46,.5,.9],bed:[1.6,2.05,.9],nightstand:[.45,.4,.5],wardrobe:[1.8,.6,2.1],shelf:[.9,.35,1.9],kitchen:[2.4,.62,.92],worktop:[1.2,.62,.91],inverter:[.5,.2,.65],home_battery:[.6,.25,1.1],wallbox:[.3,.15,.42],pool_pump:[.7,.32,.4],pool_filter:[.6,.6,1],pool_heat_pump:[1,.45,.75],pool_dosing:[.4,.2,.5],pool_valve:[.16,.1,.14],meter:[.55,.21,1.1],grid_point:[.4,.22,.6],fridge:[.6,.65,1.8],fridge_smart:[.91,.73,1.78],stairwell:[1,2.6,.02],stove:[.6,.62,.92],sink:[.9,.62,.92],bathtub:[1.7,.75,.58],shower:[.9,.9,2],wc:[.38,.6,.8],washbasin:[.6,.46,.85],desk:[1.4,.7,.75],tv_board:[1.8,.42,.5],plant:[.45,.45,1.1],rug:[2,1.4,.01],stairs:[1,3.2,2.75],stairs_u:[2.1,2.7,2.75],stool:[.55,.55,.42],lamp_ceiling:[.4,.4,.08],lamp_downlight:[.1,.1,.02],lamp_spot:[.1,.1,.14],lamp_panel:[.6,.6,.03],lamp_uplight:[.35,.35,1.8],lamp_bollard:[.16,.16,.8],lamp_garden:[.12,.12,.3],radiator:[1,.1,.6],ac_unit:[.85,.22,.3],awning:[3,2.5,.22],waste_bin:[.58,.73,1.07],mailbox:[.38,.14,.34],neon_sign:[.9,.03,.32],wall_switch:[.085,.012,.085],wall_socket:[.085,.014,.085],wifi_ap:[.2,.2,.04],water_heater:[.56,.56,1.5],robot_vacuum:[.36,.5,.1],parking:[2.6,5.2,.02],lamp_pendant:[.4,.4,.8],lamp_fan:[1.3,1.3,.45],lamp_floor:[.4,.4,1.7],lamp_table:[.28,.28,.45],lamp_wall:[.22,.12,.2],led_strip:[2,.04,.03],coffee_table:[1.1,.6,.42],tv_wall:[1.3,.08,.75],sideboard:[1.6,.45,.8],table_round:[1.1,1.1,.75],bench:[1.4,.45,.85],corner_bench:[2,1.6,.9],bar_stool:[.42,.42,.75],kitchen_wall:[.8,.35,.7],kitchen_tall:[.6,.62,2.1],island:[1.8,.9,.92],dishwasher:[.6,.62,.92],bunk_bed:[1,2.05,1.65],dresser:[1,.5,.9],washer:[.6,.6,.85],dryer:[.6,.6,.85],office_chair:[.65,.65,1.1],tall_cabinet:[.6,.6,2.1],coat_rack:[1,.35,1.9]};var Ws=["interior","front","front_glass","sidelight","sidelights","glass","sliding","passage"],Vs=["standard","bars","glass_wall","slide"];function po(r,t){return r.type==="door"?r.style&&Ws.includes(r.style)?r.style:t?"front":"interior":r.style&&Vs.includes(r.style)?r.style:"standard"}function Zl(r,t,e,n){if(t!=="sidelight"&&t!=="sidelights")return null;let i=t==="sidelights",o=r-.04,s=Math.min(1.05,Math.max(.6,o-(i?.6:.3))),a=(o-s)/(i?2:1),l=n.sidelight_width??a,c=i?n.sidelight_width2??n.sidelight_width??a:0;l=Math.max(.1,l),c=i?Math.max(.1,c):0;let d=o-.5;if(l+c>d){let u=Math.max(0,d)/(l+c);l*=u,c*=u}return i?{panels:[[.02,.02+l],[r-.02-c,r-.02]],x0:.02+l,x1:r-.02-c}:(e?!!n.sidelight_hinge:!n.sidelight_hinge)?{panels:[[.02,.02+l]],x0:.02+l,x1:r-.02}:{panels:[[r-.02-l,r-.02]],x0:.02,x1:r-.02-l}}function Ns(r){return r==="front"||r==="front_glass"||r==="sidelight"||r==="sidelights"}var ho={door:{type:"door",leaves:1,width:.9,sill:0,height:2.05,style:"interior"},front:{type:"door",leaves:1,width:1,sill:0,height:2.1,style:"front"},door_double:{type:"door",leaves:2,width:1.6,sill:0,height:2.05},window:{type:"window",leaves:1,width:1.2,sill:.9,height:1.3},window_double:{type:"window",leaves:2,width:1.6,sill:.9,height:1.3},terrace:{type:"window",leaves:1,width:1,sill:0,height:2.1},terrace_double:{type:"window",leaves:2,width:1.8,sill:0,height:2.1},garage:{type:"garage",leaves:1,width:2.5,sill:0,height:2.1},glass_wall:{type:"window",leaves:1,width:2,sill:0,height:2.4,style:"glass_wall"},terrace_slide:{type:"window",leaves:1,width:2.4,sill:0,height:2.15,style:"slide"},window_slide:{type:"window",leaves:1,width:1.6,sill:.9,height:1.3,style:"slide"}};function uo(r){if(r.type==="garage")return"garage";if(r.type==="window"&&r.style==="glass_wall")return"glass_wall";if(r.type==="window"&&r.style==="slide")return r.sill<.1?"terrace_slide":"window_slide";let t=r.leaves===2;return r.type==="door"?!t&&r.style&&Ns(r.style)?"front":t?"door_double":"door":r.sill<.1?t?"terrace_double":"terrace":t?"window_double":"window"}function un(r){r.energy={...Gu,...r.energy??{}},r.presence=r.presence??[],r.settings={...qu,...r.settings,roof:{...Wl,...r.settings?.roof??{}}};for(let t of r.floors){t.outdoor=t.outdoor??[],t.walls=t.walls??[],t.rooms=t.rooms.map(n=>({...n,panel:n.panel??[]})),t.ha_floor=t.ha_floor??null,t.placements=t.placements.map(n=>({...n,mount:n.mount??null,rotation:n.rotation??0})),t.furniture=t.furniture.map(n=>({...n,entity:n.entity??null,power:n.power??null,...n.show_if&&!n.show_if.entity?{show_if:null}:{}}));let e=t.placements.filter(n=>n.entity_id.startsWith("light.")&&!n.pin);if(e.length){let n={ceiling:"lamp_ceiling",floor:"lamp_floor",table:"lamp_table",wall:"lamp_wall"};for(let i of e){let o=n[i.mount??"ceiling"],[s,a,l]=xe[o];t.furniture.push({id:`lamp_${i.entity_id.slice(6).replace(/[^A-Za-z0-9_\-.]/g,"_")}`.slice(0,64),type:o,x:i.x,z:i.z,rotation:0,w:s,d:a,h:l,variant:null,entity:i.entity_id,power:null})}t.placements=t.placements.filter(i=>!i.entity_id.startsWith("light.")||i.pin)}t.openings=t.openings.map(n=>({...n,hinge:n.hinge??"left",leaves:n.leaves??1,swing:n.swing??"in",style:n.style??null,cover:n.cover??null,contact:n.contact??null,contact2:n.contact2??null,tilt:n.tilt??null}))}return r}function q(r){return`${r}_${Math.random().toString(36).slice(2,10)}`}function Et(r){let t=0;for(let e=0;e<r.length;e++){let[n,i]=r[e],[o,s]=r[(e+1)%r.length];t+=n*s-o*i}return t/2}function Pt(r){return Math.abs(Et(r))}function fo(r){let[t,e]=Tt(r.points),n=r.label_offset;return n&&Number.isFinite(n[0])&&Number.isFinite(n[1])?[t+n[0],e+n[1]]:[t,e]}function Tt(r){let t=Et(r);if(Math.abs(t)<1e-9){let i=r.length||1;return[r.reduce((o,s)=>o+s[0],0)/i,r.reduce((o,s)=>o+s[1],0)/i]}let e=0,n=0;for(let i=0;i<r.length;i++){let[o,s]=r[i],[a,l]=r[(i+1)%r.length],c=o*l-a*s;e+=(o+a)*c,n+=(s+l)*c}return[e/(6*t),n/(6*t)]}function mo(r){if(r.length!==4)return!1;for(let t=0;t<4;t++){let[e,n]=r[t],[i,o]=r[(t+1)%4];if(Math.abs(e-i)>1e-6&&Math.abs(n-o)>1e-6)return!1}return!0}function zt(r){let t=1/0,e=1/0,n=-1/0,i=-1/0;for(let[o,s]of r)t=Math.min(t,o),e=Math.min(e,s),n=Math.max(n,o),i=Math.max(i,s);return{x0:t,z0:e,x1:n,z1:i}}function Xt(r){let t=r.rotation*Math.PI/180,e=Math.cos(t),n=Math.sin(t),i=r.w/2,o=r.d/2;return[[-i,-o],[i,-o],[i,o],[-i,o]].map(([s,a])=>[r.x+s*e-a*n,r.z+s*n+a*e])}function B(r,t){let e=!1;for(let n=0,i=t.length-1;n<t.length;i=n++){let[o,s]=t[n],[a,l]=t[i];s>r[1]!=l>r[1]&&r[0]<(a-o)*(r[1]-s)/(l-s)+o&&(e=!e)}return e}var li={lamp_ceiling:"ceiling",lamp_downlight:"downlight",lamp_spot:"spot",lamp_panel:"panel",lamp_uplight:"uplight",lamp_bollard:"bollard",lamp_garden:"garden",lamp_pendant:"pendant",lamp_fan:"fan",lamp_floor:"floor",lamp_table:"table",lamp_wall:"wall",led_strip:"strip"};function td(r,t){for(let e of r.floors){let n=t.floors.find(i=>i.id===e.id);e.furniture=e.furniture.filter(i=>{if(!i.look_of)return!0;let o=e.placements.find(h=>h.entity_id===i.look_of);if(!o)return!1;let s=n?.placements.find(h=>h.entity_id===i.look_of),a=n?.furniture.find(h=>h.id===i.id),l=!s||s.x!==o.x||s.z!==o.z||(s.rotation??0)!==(o.rotation??0);!!a&&(a.x!==i.x||a.z!==i.z||a.rotation!==i.rotation)&&!l?(o.x=i.x,o.z=i.z,o.rotation=i.rotation):(i.x=o.x,i.z=o.z,i.rotation=o.rotation??0);let d=o.mount==="ceiling",p=o.y??(d?Math.max(.5,e.height-.05):2.2),u=Math.round(Math.max(0,d&&o.y==null?e.height-i.h:p-i.h/2)*1e3)/1e3;return i.mount_y!==u&&(i.mount_y=u),!0})}}var Xu={light:"light",switch:"switch",input_boolean:"switch",fan:"fan",cover:"cover",climate:"climate",media_player:"media",lock:"lock",sensor:"sensor",binary_sensor:"binary",camera:"camera",scene:"scene",script:"script"},Zu=new Set(["temperature","humidity","power","carbon_dioxide","energy","gas","water","volume","volume_storage","volume_flow_rate","illuminance","pressure","atmospheric_pressure","pm1","pm25","pm10","volatile_organic_compounds","volatile_organic_compounds_parts","carbon_monoxide","nitrogen_dioxide","moisture","sound_pressure","ph","conductivity"]),tf=new Set(["m\xB3","m3","L","l","kWh","Wh","MWh","lx","mV","mg/L","mg/l","ppm","\xB5S/cm","\u03BCS/cm","mS/cm"]),ef=new Set(["door","window","opening","garage_door","motion","occupancy","presence","smoke","moisture","gas","carbon_monoxide"]),go=["light","cover","climate","media","switch","fan","lock","binary","sensor","camera","scene","script"],rd=new Set(["light","switch","fan"]);function ad(r){return r.slice(0,r.indexOf("."))}function ot(r){return Xu[ad(r)]??null}function Be(r){return r!==null&&r!=="scene"&&r!=="script"}function nf(r,t){let e=new Set,n=t;for(;n&&!e.has(n);){e.add(n);let i=r.devices?.[n];if(!i)return null;if(i.area_id)return i.area_id;n=i.parent_device_id}return null}function ue(r,t){let e=r.entities?.[t];return e?e.area_id?e.area_id:nf(r,e.device_id):null}function Dn(r,t){let e=r.entities?.[t];return!!e&&(!!e.hidden||!!e.hidden_by||!!e.disabled_by)}function ed(r,t){let e=ot(t);if(!e)return!1;let n=r.entities?.[t];if(Dn(r,t)||n?.entity_category)return!1;let i=r.states[t];if(!i)return!1;let o=i.attributes.device_class,s=String(i.attributes.unit_of_measurement??"");return e==="sensor"?o?Zu.has(o)||o==="voltage"&&s==="mV":tf.has(s):e==="binary"?o?ef.has(o):!!n?.area_id:!0}var of=new Set(["battery","signal_strength","timestamp","date","duration","data_rate","data_size","frequency","enum"]);function nd(r,t){if(ot(t)!=="sensor")return!1;let e=r.entities?.[t];if(Dn(r,t)||e?.entity_category)return!1;let n=r.states[t];return!n||!n.attributes.unit_of_measurement||of.has(String(n.attributes.device_class??""))?!1:Number.isFinite(Number(n.state))||Gs(n)}var Bs=null;function fn(r){let t=Bs;if(t&&t.entities===r.entities&&t.devices===r.devices&&(t.states===r.states||(t.states=r.states,Object.keys(r.states).length===t.stateCount)))return t;let e=new Map,n=new Map,i=[],o=new Map,s=new Map;for(let l of Object.keys(r.entities??{})){let c=r.entities[l],d=c.device_id;d&&c.area_id&&(s.get(d)??s.set(d,new Set).get(d)).add(c.area_id),d&&Qs(r,l)&&(n.get(d)??n.set(d,[]).get(d)).push(l),d&&!Dn(r,l)&&!c.entity_category&&(o.get(d)??o.set(d,new Set).get(d)).add(ad(l));let p=ed(r,l),u=ue(r,l);if(!u){(p||nd(r,l))&&Be(ot(l))&&i.push(l);continue}p&&(e.get(u)??e.set(u,[]).get(u)).push(l)}if(r.entities)for(let l of Object.keys(r.states))r.entities[l]||(ed(r,l)||nd(r,l))&&Be(ot(l))&&i.push(l);i.sort((l,c)=>go.indexOf(ot(l))-go.indexOf(ot(c))||ht(r,l).localeCompare(ht(r,c)));for(let[l,c]of e){let d=r.areas?.[l]?.name;c.sort((p,u)=>{let h=go.indexOf(ot(p)),f=go.indexOf(ot(u));return h-f||ht(r,p,d).localeCompare(ht(r,u,d))})}let a=new Set([...s].filter(([,l])=>l.size>1).map(([l])=>l));return Bs={entities:r.entities,devices:r.devices,states:r.states,stateCount:Object.keys(r.states).length,areas:e,power:n,unassigned:i,domains:o,hubs:a},Bs}function ze(r,t){return!t||!r.entities?[]:fn(r).areas.get(t)??[]}function ld(r,t){return r.entities?[...fn(r).areas].filter(([e])=>e!==t).map(([e,n])=>({areaId:e,name:r.areas?.[e]?.name??e,ids:n.filter(i=>Be(ot(i)))})).filter(e=>e.ids.length).sort((e,n)=>e.name.localeCompare(n.name)):[]}function dd(r){return r.entities?fn(r).unassigned:[]}var js={temperature:"temperature",humidity:"humidity",co2:"carbon_dioxide"},sf=new Set(["climate","water_heater","switch","button","camera","media_player","vacuum","light","fan","lawn_mower"]),rf=/(flow|return|nozzle|hotend|extruder|heatbed|(^|[^a-z])bed($|[^a-z])|chamber|cpu|gpu|chip|soc|batter|water|boiler|outdoor|outside|exhaust|sole|brine|compressor|motor|freezer|fridge)/i;function Ks(r,t){let e=r.entities?.[t]?.device_id,n=e&&!fn(r).hubs.has(e)?fn(r).domains.get(e):void 0;return n&&[...n].some(i=>sf.has(i))?!1:!rf.test(`${t} ${r.states[t]?.attributes.friendly_name??""}`)}function cd(r,t,e,n){let i=e.climate?.[n];if(i==="none")return[];if(i)return r.states[i]?[i]:[];let o=js[n],s=(h,f)=>B([h,f],e.points),a=t?.placements.filter(h=>h.entity_id.startsWith("sensor."))??[],l=a.filter(h=>s(h.x,h.z)).map(h=>h.entity_id),c=new Set(a.filter(h=>!s(h.x,h.z)).map(h=>h.entity_id)),d=[...new Set([...ze(r,e.area_id).filter(h=>!c.has(h)),...l])],p=d.filter(h=>h.startsWith("sensor.")&&r.states[h]?.attributes.device_class===o&&(e.outdoor||Ks(r,h)));if(p.length)return p;let u=Us[n];return u?d.filter(h=>h.startsWith("climate.")&&typeof r.states[h]?.attributes[u]=="number"):[]}var Us={temperature:"current_temperature",humidity:"current_humidity"};function af(r,t){return!!r.entities&&fn(r).hubs.has(t)}function lf(r,t){return r.entities?fn(r).power.get(t)??[]:[]}function ht(r,t,e,n=!1){let i=r.states[t],o=r.entities?.[t],s=i?.attributes.friendly_name??o?.name??t;if(n&&o?.name&&o.device_id){let a=r.devices?.[o.device_id],l=(a?.name_by_user||a?.name||"").trim();l&&s.toLowerCase()===`${l} ${o.name}`.toLowerCase()&&(s=o.name)}if(e&&s.length>e.length+1&&s.toLowerCase().startsWith(e.toLowerCase()+" ")){let a=s.slice(e.length+1);return a.charAt(0).toUpperCase()+a.slice(1)}return s}function Gs(r){return!r||r.state==="unavailable"||r.state==="unknown"}function pd(r){return!!r&&r.entity_id.startsWith("sensor.")&&r.attributes.device_class==="enum"}function _o(r,t,e=null){if(r==="camera")return e==="ceiling"?Math.max(.5,t-.05):2.2;if(r==="light"&&e){if(e==="floor")return 1.95;if(e==="table")return 1.25;if(e==="wall")return 1.95}switch(r){case"light":return Math.max(.5,t-.25);case"cover":return Math.min(2,t-.3);case"climate":return .6;case"media":return .9;case"binary":case"sensor":return 1.4;default:return 1.05}}function df(r,t){let e=1/0;for(let n=0;n<t.length;n++){let i=t[n],o=t[(n+1)%t.length],s=o[0]-i[0],a=o[1]-i[1],l=s*s+a*a||1,c=Math.min(1,Math.max(0,((r[0]-i[0])*s+(r[1]-i[1])*a)/l));e=Math.min(e,Math.hypot(r[0]-i[0]-s*c,r[1]-i[1]-a*c))}return e}function hd(r,t,e=[]){if(r.points.length<3||!t.length)return[];let n=r.points,i=n.map(w=>w[0]),o=n.map(w=>w[1]),s=Math.min(...i),a=Math.min(...o),l=Math.max(...i),c=Math.max(...o),d=Math.min(l-s,c-a),p=Math.max(.1,Math.min(.25,d/8)),u=Math.min(.35,d/5),h=Tt(n),f=[];for(let w=s+p/2;w<l;w+=p)for(let y=a+p/2;y<c;y+=p){let x=[w,y];if(!B(x,n))continue;let M=df(x,n);M<u||f.push({p:x,wall:M})}f.length||f.push({p:h,wall:0});let _=[...e],v=[],g=Math.min(.7,d/4);for(let w of t){let y=ot(w)==="light",x=f[0].p,M=-1/0;for(let{p:$,wall:A}of f){let H=_.length?Math.min(..._.map(S=>Math.hypot($[0]-S[0],$[1]-S[1]))):3,E=Math.hypot($[0]-h[0],$[1]-h[1]),D=Math.min(H,3)*2;E<g&&!y&&(D-=10),D-=y?E*.35:A*1.2,D>M+1e-9&&(M=D,x=$)}let I=[Math.round(x[0]*100)/100,Math.round(x[1]*100)/100];_.push(I),v.push({entity_id:w,x:I[0],z:I[1],y:null,mount:null})}return v}var cf=new Set([void 0,"shutter","blind","awning","shade","curtain","window"]),pf=new Set(["garage","gate"]),hf=new Set(["window","opening"]),uf=/valve|ventil|actuator|aktor|stellantrieb|klep/i,ff=/window|fenster|raam|fen[eê]tre|finestra|ventana/i,mf=(r,t)=>{let e=r.states[t],n=e?.attributes.device_class;if(!n||!hf.has(n))return!1;if(n==="window")return!0;let i=`${t} ${String(e?.attributes.friendly_name??"")}`;return!uf.test(i)||ff.test(i)};function di(r,t,e=!1){let n=new Map;return t.length&&r.forEach((i,o)=>{let s=e&&t.length===1?t[0]:t[o];s&&n.set(i.id,s)}),n}function qs(r,t){let e=new Map,n=(o,s)=>o==="none"?null:o??s??null,i=(o,s,a)=>{let l=n(o.cover,s);return{cover:l,contact:o.sensor==="handle"&&o.contact==null?null:n(o.contact,a),tilt:o.tilt==="none"?null:o.tilt,contact2:o.leaves===2&&o.contact2&&o.contact2!=="none"?o.contact2:null,lock:(o.type==="door"||o.type==="window"&&o.sill<=.01)&&o.lock&&o.lock!=="none"?o.lock:null,tilt2:o.leaves===2&&o.tilt2&&o.tilt2!=="none"?o.tilt2:null,position:l&&ot(l)==="cover"&&o.position&&o.position!=="none"?o.position:null,positionInverted:!!o.position_inverted,...o.slat_invert?{slatInvert:!0}:{},tiltAngle:o.tilt_angle&&o.tilt_angle!=="none"?o.tilt_angle:null,tiltMax:o.tilt_max??null,tiltOffset:o.tilt_offset??null,tiltInvert:!!o.tilt_invert,shut:!!o.shut,...o.contact_invert?{contactInvert:!0}:{}}};for(let o of t){for(let s of o.rooms){let a=o.openings.filter(y=>y.room_id===s.id).sort((y,x)=>y.edge-x.edge||y.offset-x.offset);if(!a.length)continue;let l=ze(r,s.area_id),c=y=>r.states[y]?.attributes.device_class,d=l.filter(y=>ot(y)==="cover"&&cf.has(c(y))),p=a.filter(y=>y.type==="window"),u=a.filter(y=>y.type==="door"),h=a.filter(y=>y.type==="garage"),f=di(p,d,!0),_=di(p,l.filter(y=>ot(y)==="binary"&&mf(r,y))),v=di(u,l.filter(y=>ot(y)==="binary"&&c(y)==="door")),g=di(h,l.filter(y=>ot(y)==="cover"&&pf.has(c(y)??""))),w=di(h,l.filter(y=>ot(y)==="binary"&&c(y)==="garage_door"));for(let y of a){let x=y.type==="window"?f:y.type==="garage"?g:null,M=y.type==="window"?_:y.type==="garage"?w:v;e.set(y.id,i(y,x?.get(y.id),M.get(y.id)))}}for(let s of o.openings)e.has(s.id)||e.set(s.id,i(s))}return e}var gf=[[/^(tilted|tilt)/i,"tilted"],[/^(open|opened|on)$/i,"open"],[/^(closed|close|off)$/i,"closed"]];function Ys(r){if(!r||Gs(r))return null;let t=r.attributes.window_state;for(let e of[typeof t=="string"?t:null,r.state]){if(!e)continue;let n=gf.find(([i])=>i.test(e.trim()));if(n)return n[1]}return null}function Cn(r){return!!r&&/^(switch|button|input_button)\./.test(r)}function ud(r,t=!1){let e=r?.attributes.current_tilt_position;if(typeof e!="number"||!Number.isFinite(e))return null;let n=Math.min(100,Math.max(0,e));return t?100-n:n}function bo(r,t){let e=new Map,n=[];for(let s of t){let a=ot(s)==="camera"?`camera:${s}`:r.entities?.[s]?.device_id??`entity:${s}`,l=e.get(a);l||(e.set(a,l=[]),n.push(a)),l.push(s)}let i=n.map(s=>{let a=e.get(s),l=a.find(c=>!r.entities?.[c]?.name)??a[0];return{primary:l,others:a.filter(c=>c!==l)}}),o=new Map(t.map((s,a)=>[s,a]));return i.sort((s,a)=>o.get(s.primary)-o.get(a.primary))}function _f(r,t){return bo(r,t).map(e=>e.primary)}var id={robot_vacuum:/(vacuum|robo|roomba|roborock|dreame|ecovacs|deebot)/i,tv_board:/\b(tv|television|fire ?tv|apple ?tv|chromecast|shield)/i,tv_wall:/\b(tv|television|fire ?tv|apple ?tv|chromecast|shield)/i,desk:/\b(pc|computer|desktop|monitor|workstation)/i,fridge:/(fridge|freezer)/i,fridge_smart:/(fridge|freezer)/i,stove:/(cooktop|stove|induction)/i,kitchen_tall:/(oven)/i,dishwasher:/(dishwasher)/i,washer:/(washer|washing)/i,dryer:/(dryer)/i,kitchen:/(coffee|kettle)/i,island:/(cooktop|induction)/i,sink:/(dishwasher)/i,radiator:/(radiator|thermostat|climate|trv)/i,ac_unit:/(air ?con|aircon|split|\bac\b|clim)/i,awning:/(awning)/i},fd=new Set(["tv_board","tv_wall"]);function md(r,t){let e=r.states[t.entity];if(!e)return!1;let n=t.attribute?e.attributes[t.attribute]:e.state;if(n==null)return!1;let i=String(n).toLowerCase(),o=t.state.trim().toLowerCase();return t.state.trim()==="*"||i===o||o.length>=3&&i.includes(o)}function Wn(r){return fd.has(r)||!!ul(r)}function vo(r){return Wn(r)||r==="desk"||r==="fridge_smart"}var od={lamp_ceiling:/(ceiling|main)/i,lamp_downlight:/(spot|downlight)/i,lamp_spot:/(spot)/i,lamp_panel:/(panel|ceiling)/i,lamp_uplight:/(uplight)/i,lamp_bollard:/(garden|path|poller|outdoor)/i,lamp_garden:/(garden|spot|outdoor|tree)/i,lamp_pendant:/(pendant|dining)/i,lamp_fan:/(fan|ceiling)/i,lamp_floor:/(floor)/i,lamp_table:/(table|bedside|reading)/i,lamp_wall:/(wall)/i,led_strip:/(led|strip|band)/i};function Qs(r,t){return t.startsWith("sensor.")&&r.states[t]?.attributes.device_class==="power"}function Js(r,t){if(Qs(r,t))return t;if(t.startsWith("binary_sensor."))return null;let e=r.entities?.[t]?.device_id;if(!e)return null;let n=af(r,e),i=ue(r,t),o=lf(r,e).filter(_=>_!==t);if(!o.length)return null;let s=`sensor.${t.slice(t.indexOf(".")+1)}_power`;if(o.includes(s))return s;let a=_=>String(r.states[_]?.attributes.friendly_name??"").trim().toLowerCase(),l=(_,v)=>{let g=v.slice(v.indexOf(".")+1),w=a(v);return g.length>=4&&_.slice(_.indexOf(".")+1).includes(g)?g.length:w.length>=4&&a(_).includes(w)?w.length:0},c=o.length>1||n?Object.values(r.entities??{}).filter(_=>_.device_id===e&&!_.entity_id.startsWith("sensor.")).map(_=>_.entity_id):[t],d=_=>{let v=null,g=0;for(let w of c){let y=l(_,w);y>g&&([v,g]=[w,y])}return v},p=new Map(o.map(_=>[_,d(_)])),u=o.find(_=>p.get(_)===t);if(u)return u;let h=o.filter(_=>p.get(_)===null),f=h.find(_=>i!==null&&ue(r,_)===i);return f||n?f??null:h.find(_=>i===null||ue(r,_)===null||ue(r,_)===i)??null}function mn(r,t){let e=new Map;for(let n of t){let i=new Set([...n.furniture.flatMap(o=>[o.entity,o.power]),...n.placements.map(o=>o.entity_id)].filter(o=>!!o&&o!=="none"));for(let o of n.furniture){let s=o.type in od,a=s?od[o.type]:id[o.type]??(ye(o.type)?id.robot_vacuum:void 0);if(!a&&o.entity==null&&o.power==null)continue;let l=n.rooms.find(h=>h.points.length>=3&&B([o.x,o.z],h.points))??(o.type==="awning"?ai(n).find(h=>B([o.x,o.z],h.points)):void 0),c=l?_f(r,ze(r,l.area_id)):[],d=h=>`${h} ${ht(r,h)}`,p=o.entity==="none"?null:o.entity??null;if(o.entity==null){let h=c.filter(f=>!i.has(f));if(s){let f=h.filter(_=>ot(_)==="light");p=f.find(_=>a.test(d(_)))??f[0]??null}else if(ye(o.type)){let f=l?.area_id??null;p=Object.keys(r.entities??{}).find(_=>_.startsWith("vacuum.")&&!i.has(_)&&!Dn(r,_)&&ue(r,_)===f)??null}else if(o.type==="radiator"||o.type==="ac_unit"){let f=h.filter(_=>ot(_)==="climate");p=f.find(_=>a.test(d(_)))??f[0]??null}else if(Wn(o.type)){let f=h.filter(_=>ot(_)==="media");p=f.find(_=>r.states[_]?.attributes.device_class==="tv")??f.find(_=>a?.test(d(_)))??(fd.has(o.type)?f[0]??null:null)}else o.type==="awning"?p=h.find(f=>f.startsWith("cover.")&&(a?.test(d(f))||r.states[f]?.attributes.device_class==="awning"))??null:a&&(p=h.find(f=>["switch","media","fan"].includes(ot(f)??"")&&a.test(d(f)))??null);p&&i.add(p)}let u=o.power==="none"?null:o.power??null;o.power==null&&(u=p?Js(r,p):null,!u&&a&&l&&!s&&(u=ze(r,l.area_id).find(f=>Qs(r,f)&&!i.has(f)&&a.test(d(f)))??null),u&&i.add(u)),(p||u)&&e.set(o.id,{entity:p,power:u})}}return e}function gd(r,t,e,n=[]){let i=Il(t,e),o=mn(r,[t]),s=qs(r,[t]),a=[...t.placements.filter(p=>i(p.x,p.z)).map(p=>p.entity_id),...t.furniture.filter(p=>i(p.x,p.z)).flatMap(p=>[o.get(p.id)?.entity,o.get(p.id)?.power]),...t.openings.filter(p=>p.room_id===e.id).flatMap(p=>{let u=s.get(p.id);return u?[u.cover,u.contact,u.tilt,u.contact2]:[]}),...n.flatMap(p=>[p.window,p.cover,p.contact,p.tilt]),...e.panel??[]].filter(p=>!!p&&!!r.states[p]),l=new Set(e.hidden??[]),c=[...new Set(a)].filter(p=>!l.has(p)),d=new Set(c);return{shown:c,more:ze(r,e.area_id).filter(p=>!d.has(p)&&!l.has(p))}}var sd=/(^|_)(current_room|current_segment|current_area)($|_)/,bf={soc:/(^|_)(soc|state_of_charge|battery_level|battery)($|_)/,range:/(^|_)(range|remaining_range)($|_)/,charging:/(charging|charge_power|charger_power)/,plugged:/(plug|cable|connected)/,lock:/(lock)/,climate:/(climat|preheat|precondition|hvac)/,tracker:/./};function _d(r,t){let e=t.car??{},n=p=>p&&p!=="none"?p:null,i=n(e.device)??n(t.entity),o=i?r.entities?.[i]?.device_id:null,s=o&&r.entities?Object.values(r.entities).filter(p=>p.device_id===o).map(p=>p.entity_id):[],a=p=>`${p} ${r.states[p]?.attributes.friendly_name??""} ${r.entities?.[p]?.translation_key??""}`.toLowerCase().replace(/[\s-]+/g,"_"),l=(p,u,h)=>s.find(f=>u.includes(f.split(".")[0])&&bf[p].test(a(f))&&(!h||h(f)))??null,c=p=>String(r.states[p]?.attributes.unit_of_measurement??""),d=p=>String(r.states[p]?.attributes.device_class??"");return{soc:n(e.soc)??s.find(p=>p.startsWith("sensor.")&&d(p)==="battery")??l("soc",["sensor"],p=>c(p)==="%"),range:n(e.range)??l("range",["sensor"],p=>/km|mi/.test(c(p)))??l("range",["sensor"]),charging:n(e.charging)??l("charging",["sensor"],p=>/^k?W$/.test(c(p)))??l("charging",["binary_sensor","switch"]),plugged:n(e.plugged)??s.find(p=>p.startsWith("binary_sensor.")&&d(p)==="plug")??l("plugged",["binary_sensor"]),lock:n(e.lock)??s.find(p=>p.startsWith("lock."))??l("lock",["binary_sensor"]),climate:n(e.climate)??s.find(p=>p.startsWith("climate."))??l("climate",["switch","binary_sensor"]),tracker:n(e.tracker)??s.find(p=>p.startsWith("device_tracker."))??null}}function bd(r,t,e){if(e==="none")return null;if(e)return e;let n=t?r.entities?.[t]?.device_id:null;if(!n||!r.entities)return null;for(let i of Object.values(r.entities))if(!(i.device_id!==n||!i.entity_id.startsWith("sensor."))&&(sd.test(i.translation_key??"")||sd.test(i.entity_id.split(".")[1])))return i.entity_id;return null}var vd="#ff3fb4";var wo=globalThis,yo=wo.ShadowRoot&&(wo.ShadyCSS===void 0||wo.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Xs=Symbol(),wd=new WeakMap,ci=class{constructor(t,e,n){if(this._$cssResult$=!0,n!==Xs)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(yo&&t===void 0){let n=e!==void 0&&e.length===1;n&&(t=wd.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),n&&wd.set(e,t))}return t}toString(){return this.cssText}},yd=r=>new ci(typeof r=="string"?r:r+"",void 0,Xs),wt=(r,...t)=>{let e=r.length===1?r[0]:t.reduce((n,i,o)=>n+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+r[o+1],r[0]);return new ci(e,r,Xs)},$d=(r,t)=>{if(yo)r.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let n=document.createElement("style"),i=wo.litNonce;i!==void 0&&n.setAttribute("nonce",i),n.textContent=e.cssText,r.appendChild(n)}},Zs=yo?r=>r:r=>r instanceof CSSStyleSheet?(t=>{let e="";for(let n of t.cssRules)e+=n.cssText;return yd(e)})(r):r;var{is:wf,defineProperty:yf,getOwnPropertyDescriptor:$f,getOwnPropertyNames:xf,getOwnPropertySymbols:kf,getPrototypeOf:Mf}=Object,$o=globalThis,xd=$o.trustedTypes,Sf=xd?xd.emptyScript:"",Pf=$o.reactiveElementPolyfillSupport,pi=(r,t)=>r,tr={toAttribute(r,t){switch(t){case Boolean:r=r?Sf:null;break;case Object:case Array:r=r==null?r:JSON.stringify(r)}return r},fromAttribute(r,t){let e=r;switch(t){case Boolean:e=r!==null;break;case Number:e=r===null?null:Number(r);break;case Object:case Array:try{e=JSON.parse(r)}catch{e=null}}return e}},Md=(r,t)=>!wf(r,t),kd={attribute:!0,type:String,converter:tr,reflect:!1,useDefault:!1,hasChanged:Md};Symbol.metadata??=Symbol("metadata"),$o.litPropertyMetadata??=new WeakMap;var Oe=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=kd){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let n=Symbol(),i=this.getPropertyDescriptor(t,n,e);i!==void 0&&yf(this.prototype,t,i)}}static getPropertyDescriptor(t,e,n){let{get:i,set:o}=$f(this.prototype,t)??{get(){return this[e]},set(s){this[e]=s}};return{get:i,set(s){let a=i?.call(this);o?.call(this,s),this.requestUpdate(t,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??kd}static _$Ei(){if(this.hasOwnProperty(pi("elementProperties")))return;let t=Mf(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(pi("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(pi("properties"))){let e=this.properties,n=[...xf(e),...kf(e)];for(let i of n)this.createProperty(i,e[i])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[n,i]of e)this.elementProperties.set(n,i)}this._$Eh=new Map;for(let[e,n]of this.elementProperties){let i=this._$Eu(e,n);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let n=new Set(t.flat(1/0).reverse());for(let i of n)e.unshift(Zs(i))}else t!==void 0&&e.push(Zs(t));return e}static _$Eu(t,e){let n=e.attribute;return n===!1?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let n of e.keys())this.hasOwnProperty(n)&&(t.set(n,this[n]),delete this[n]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return $d(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,n){this._$AK(t,n)}_$ET(t,e){let n=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,n);if(i!==void 0&&n.reflect===!0){let o=(n.converter?.toAttribute!==void 0?n.converter:tr).toAttribute(e,n.type);this._$Em=t,o==null?this.removeAttribute(i):this.setAttribute(i,o),this._$Em=null}}_$AK(t,e){let n=this.constructor,i=n._$Eh.get(t);if(i!==void 0&&this._$Em!==i){let o=n.getPropertyOptions(i),s=typeof o.converter=="function"?{fromAttribute:o.converter}:o.converter?.fromAttribute!==void 0?o.converter:tr;this._$Em=i;let a=s.fromAttribute(e,o.type);this[i]=a??this._$Ej?.get(i)??a,this._$Em=null}}requestUpdate(t,e,n,i=!1,o){if(t!==void 0){let s=this.constructor;if(i===!1&&(o=this[t]),n??=s.getPropertyOptions(t),!((n.hasChanged??Md)(o,e)||n.useDefault&&n.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(s._$Eu(t,n))))return;this.C(t,e,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:n,reflect:i,wrapped:o},s){n&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,s??e??this[t]),o!==!0||s!==void 0)||(this._$AL.has(t)||(this.hasUpdated||n||(e=void 0),this._$AL.set(t,e)),i===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,o]of this._$Ep)this[i]=o;this._$Ep=void 0}let n=this.constructor.elementProperties;if(n.size>0)for(let[i,o]of n){let{wrapped:s}=o,a=this[i];s!==!0||this._$AL.has(i)||a===void 0||this.C(i,void 0,o,a)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(e)):this._$EM()}catch(n){throw t=!1,this._$EM(),n}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};Oe.elementStyles=[],Oe.shadowRootOptions={mode:"open"},Oe[pi("elementProperties")]=new Map,Oe[pi("finalized")]=new Map,Pf?.({ReactiveElement:Oe}),($o.reactiveElementVersions??=[]).push("2.1.2");var nr=globalThis,Sd=r=>r,xo=nr.trustedTypes,Pd=xo?xo.createPolicy("lit-html",{createHTML:r=>r}):void 0,ir="$lit$",He=`lit$${Math.random().toFixed(9).slice(2)}$`,or="?"+He,Ef=`<${or}>`,bn=document,ui=()=>bn.createComment(""),fi=r=>r===null||typeof r!="object"&&typeof r!="function",sr=Array.isArray,Fd=r=>sr(r)||typeof r?.[Symbol.iterator]=="function",er=`[ 	
\f\r]`,hi=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ed=/-->/g,Id=/>/g,gn=RegExp(`>|${er}(?:([^\\s"'>=/]+)(${er}*=${er}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Ad=/'/g,Rd=/"/g,zd=/^(?:script|style|textarea|title)$/i,rr=r=>(t,...e)=>({_$litType$:r,strings:t,values:e}),m=rr(1),z=rr(2),p_=rr(3),fe=Symbol.for("lit-noChange"),b=Symbol.for("lit-nothing"),Td=new WeakMap,_n=bn.createTreeWalker(bn,129);function Od(r,t){if(!sr(r)||!r.hasOwnProperty("raw"))throw Error("invalid template strings array");return Pd!==void 0?Pd.createHTML(t):t}var Hd=(r,t)=>{let e=r.length-1,n=[],i,o=t===2?"<svg>":t===3?"<math>":"",s=hi;for(let a=0;a<e;a++){let l=r[a],c,d,p=-1,u=0;for(;u<l.length&&(s.lastIndex=u,d=s.exec(l),d!==null);)u=s.lastIndex,s===hi?d[1]==="!--"?s=Ed:d[1]!==void 0?s=Id:d[2]!==void 0?(zd.test(d[2])&&(i=RegExp("</"+d[2],"g")),s=gn):d[3]!==void 0&&(s=gn):s===gn?d[0]===">"?(s=i??hi,p=-1):d[1]===void 0?p=-2:(p=s.lastIndex-d[2].length,c=d[1],s=d[3]===void 0?gn:d[3]==='"'?Rd:Ad):s===Rd||s===Ad?s=gn:s===Ed||s===Id?s=hi:(s=gn,i=void 0);let h=s===gn&&r[a+1].startsWith("/>")?" ":"";o+=s===hi?l+Ef:p>=0?(n.push(c),l.slice(0,p)+ir+l.slice(p)+He+h):l+He+(p===-2?a:h)}return[Od(r,o+(r[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),n]},mi=class r{constructor({strings:t,_$litType$:e},n){let i;this.parts=[];let o=0,s=0,a=t.length-1,l=this.parts,[c,d]=Hd(t,e);if(this.el=r.createElement(c,n),_n.currentNode=this.el.content,e===2||e===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(i=_n.nextNode())!==null&&l.length<a;){if(i.nodeType===1){if(i.hasAttributes())for(let p of i.getAttributeNames())if(p.endsWith(ir)){let u=d[s++],h=i.getAttribute(p).split(He),f=/([.?@])?(.*)/.exec(u);l.push({type:1,index:o,name:f[2],strings:h,ctor:f[1]==="."?Mo:f[1]==="?"?So:f[1]==="@"?Po:wn}),i.removeAttribute(p)}else p.startsWith(He)&&(l.push({type:6,index:o}),i.removeAttribute(p));if(zd.test(i.tagName)){let p=i.textContent.split(He),u=p.length-1;if(u>0){i.textContent=xo?xo.emptyScript:"";for(let h=0;h<u;h++)i.append(p[h],ui()),_n.nextNode(),l.push({type:2,index:++o});i.append(p[u],ui())}}}else if(i.nodeType===8)if(i.data===or)l.push({type:2,index:o});else{let p=-1;for(;(p=i.data.indexOf(He,p+1))!==-1;)l.push({type:7,index:o}),p+=He.length-1}o++}}static createElement(t,e){let n=bn.createElement("template");return n.innerHTML=t,n}};function vn(r,t,e=r,n){if(t===fe)return t;let i=n!==void 0?e._$Co?.[n]:e._$Cl,o=fi(t)?void 0:t._$litDirective$;return i?.constructor!==o&&(i?._$AO?.(!1),o===void 0?i=void 0:(i=new o(r),i._$AT(r,e,n)),n!==void 0?(e._$Co??=[])[n]=i:e._$Cl=i),i!==void 0&&(t=vn(r,i._$AS(r,t.values),i,n)),t}var ko=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:n}=this._$AD,i=(t?.creationScope??bn).importNode(e,!0);_n.currentNode=i;let o=_n.nextNode(),s=0,a=0,l=n[0];for(;l!==void 0;){if(s===l.index){let c;l.type===2?c=new Vn(o,o.nextSibling,this,t):l.type===1?c=new l.ctor(o,l.name,l.strings,this,t):l.type===6&&(c=new Eo(o,this,t)),this._$AV.push(c),l=n[++a]}s!==l?.index&&(o=_n.nextNode(),s++)}return _n.currentNode=bn,i}p(t){let e=0;for(let n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(t,n,e),e+=n.strings.length-2):n._$AI(t[e])),e++}},Vn=class r{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,n,i){this.type=2,this._$AH=b,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=n,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=vn(this,t,e),fi(t)?t===b||t==null||t===""?(this._$AH!==b&&this._$AR(),this._$AH=b):t!==this._$AH&&t!==fe&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Fd(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==b&&fi(this._$AH)?this._$AA.nextSibling.data=t:this.T(bn.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:n}=t,i=typeof n=="number"?this._$AC(t):(n.el===void 0&&(n.el=mi.createElement(Od(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===i)this._$AH.p(e);else{let o=new ko(i,this),s=o.u(this.options);o.p(e),this.T(s),this._$AH=o}}_$AC(t){let e=Td.get(t.strings);return e===void 0&&Td.set(t.strings,e=new mi(t)),e}k(t){sr(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,n,i=0;for(let o of t)i===e.length?e.push(n=new r(this.O(ui()),this.O(ui()),this,this.options)):n=e[i],n._$AI(o),i++;i<e.length&&(this._$AR(n&&n._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let n=Sd(t).nextSibling;Sd(t).remove(),t=n}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},wn=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,n,i,o){this.type=1,this._$AH=b,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=o,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=b}_$AI(t,e=this,n,i){let o=this.strings,s=!1;if(o===void 0)t=vn(this,t,e,0),s=!fi(t)||t!==this._$AH&&t!==fe,s&&(this._$AH=t);else{let a=t,l,c;for(t=o[0],l=0;l<o.length-1;l++)c=vn(this,a[n+l],e,l),c===fe&&(c=this._$AH[l]),s||=!fi(c)||c!==this._$AH[l],c===b?t=b:t!==b&&(t+=(c??"")+o[l+1]),this._$AH[l]=c}s&&!i&&this.j(t)}j(t){t===b?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},Mo=class extends wn{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===b?void 0:t}},So=class extends wn{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==b)}},Po=class extends wn{constructor(t,e,n,i,o){super(t,e,n,i,o),this.type=5}_$AI(t,e=this){if((t=vn(this,t,e,0)??b)===fe)return;let n=this._$AH,i=t===b&&n!==b||t.capture!==n.capture||t.once!==n.once||t.passive!==n.passive,o=t!==b&&(n===b||i);i&&this.element.removeEventListener(this.name,this,n),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},Eo=class{constructor(t,e,n){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(t){vn(this,t)}},Ld={M:ir,P:He,A:or,C:1,L:Hd,R:ko,D:Fd,V:vn,I:Vn,H:wn,N:So,U:Po,B:Mo,F:Eo},If=nr.litHtmlPolyfillSupport;If?.(mi,Vn),(nr.litHtmlVersions??=[]).push("3.3.3");var Dd=(r,t,e)=>{let n=e?.renderBefore??t,i=n._$litPart$;if(i===void 0){let o=e?.renderBefore??null;n._$litPart$=i=new Vn(t.insertBefore(ui(),o),o,void 0,e??{})}return i._$AI(r),i};var ar=globalThis,ft=class extends Oe{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Dd(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return fe}};ft._$litElement$=!0,ft.finalized=!0,ar.litElementHydrateSupport?.({LitElement:ft});var Af=ar.litElementPolyfillSupport;Af?.({LitElement:ft});(ar.litElementVersions??=[]).push("4.2.2");var lr={natural:!0,signal:!0,shadows:!0,floors:1,cutDark:!0,sun:.45,ao:.45},Io=[{id:"neon",base:"neon",group:"neon",aliases:["neon","standard"]},{id:"blueprint",base:"blueprint",group:"neon",aliases:["blueprint"]},{id:"day",base:"day",group:"neon",aliases:["day","light"]},{id:"focus",base:"neon",group:"neon",palette:{line:"#394150",dark:"#07090d",light:"#2c313a",hue:0,lift:.05,contrast:2.5},signal:!0,sun:.2,bg:["#030407","#0b0e14"],aliases:["focus","night","dark"]},{id:"synth",base:"neon",group:"neon",palette:{line:"#ff3fd2",dark:"#12051f",light:"#3a1460",hue:.2,lift:.05,contrast:2.5},signal:!0,sun:.2,bg:["#08010f","#2a0838"],aliases:["synthwave","synth","retro","party"]},{id:"cozy",base:"day",group:"homely",...lr,palette:null,bg:["#f1efeb","#d9d5ce"],aliases:["cozy","homely","real"]},{id:"evening",base:"neon",group:"homely",...lr,sun:.4,dim:.75,bg:["#14161c","#272630"],aliases:["evening","cozy evening"]},{id:"winter",base:"neon",group:"homely",...lr,sun:.4,dim:.8,bg:["#0b1322","#1d2a40"],aliases:["winter","christmas"]},{id:"model",base:"day",group:"designed",palette:{line:"#8a8f98",dark:"#cfcac2",light:"#fbfaf7",hue:.08,lift:.35,contrast:3.2},signal:!0,sun:.3,ao:.3,shadows:!0,bg:["#eeece8","#d6d2cb"],aliases:["model","architect","white"]},{id:"pastel",base:"day",group:"designed",palette:{line:"#3b3f5c",dark:"#b7c4e6",light:"#fff4ea",hue:.55,lift:.3,contrast:3},signal:!0,sun:.25,ao:.2,shadows:!0,bg:["#f4efe8","#e3e7f2"],aliases:["pastel","kids"]},{id:"warm",base:"day",group:"designed",palette:{line:"#5a4632",dark:"#b0906c",light:"#f4ead9",hue:.15,lift:.3,contrast:3},signal:!0,sun:.3,ao:.3,shadows:!0,bg:["#f0e7d7","#d9cbb3"],aliases:["warm","wood","paper"]}],k_=Io.map(r=>r.id),Rf=new Map(Io.map(r=>[r.id,r])),Ao=[];function dr(r){Ao=(r??[]).filter(t=>t&&typeof t.id=="string"&&t.id.startsWith("my_")&&typeof t.name=="string").map(t=>({...t,group:"custom",aliases:[t.name]}))}function gi(){return Ao.length?[...Io,...Ao]:Io}function _i(r){return r?Rf.get(r)??Ao.find(t=>t.id===r):void 0}function Cd(){return`my_${Math.random().toString(36).slice(2,8)}`}function Ro(r,t,e={}){let n=["neon","homely","designed","custom"],i=gi();return m`${e.none?m`<option value="" ?selected=${!t}>${r("style_none")}</option>`:b}
    ${e.auto||e.house?m`<optgroup label=${r("style_group_auto")}>
          ${e.house?m`<option value="house" ?selected=${t==="house"}>${r("style_house")}</option>`:b}
          ${e.auto?m`<option value="auto" ?selected=${t==="auto"}>${r("theme_auto")}</option>`:b}
        </optgroup>`:b}
    ${n.filter(o=>i.some(s=>s.group===o)).map(o=>m`<optgroup label=${r(`style_group_${o}`)}>
            ${i.filter(s=>s.group===o).map(s=>m`<option value=${s.id} ?selected=${t===s.id}>${s.name??r(`style_${s.id}`)}</option>`)}
          </optgroup>`)}`}function Wd(r){return typeof r=="string"&&(r==="auto"||r==="house"||r.startsWith("my_")||gi().some(t=>t.id===r))}function Vd(r,t,e,n,i=!1){let o=s=>{let a=s?.value.trim();!s||!a||(s.value="",n([...r,a]))};return m`<div class="fp3d-lines ${i?"fp3d-wide":""}" role="group" aria-label=${e.label}>
    ${e.label}
    ${r.map((s,a)=>m`<div class="fp3d-lines-row">
        <span>${s}</span>
        <button type="button" title=${e.remove} aria-label=${`${e.remove}: ${s}`} ?disabled=${t} @click=${()=>n(r.filter((l,c)=>c!==a))}>✕</button>
      </div>`)}
    <div class="fp3d-lines-add">
      <input
        type="text"
        maxlength="160"
        placeholder=${e.placeholder}
        aria-label=${e.placeholder}
        ?disabled=${t}
        @keydown=${s=>{s.key==="Enter"&&(s.preventDefault(),o(s.target))}}
      />
      <button type="button" class="fp3d-btn" ?disabled=${t} @click=${s=>o(s.currentTarget.previousElementSibling)}>
        ${e.add}
      </button>
    </div>
  </div>`}var Nn={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},yn=r=>(...t)=>({_$litDirective$:r,values:t}),je=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,n){this._$Ct=t,this._$AM=e,this._$Ci=n}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}};var bi=class extends je{constructor(t){if(super(t),this.it=b,t.type!==Nn.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(t){if(t===b||t==null)return this._t=void 0,this.it=t;if(t===fe)return t;if(typeof t!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(t===this.it)return this._t;this.it=t;let e=[t];return e.raw=e,this._t={_$litType$:this.constructor.resultType,strings:e,values:[]}}};bi.directiveName="unsafeHTML",bi.resultType=1;var Nd=yn(bi);var{I:Tf}=Ld,Bd=r=>r;var Kd=r=>r.strings===void 0,jd=()=>document.createComment(""),Bn=(r,t,e)=>{let n=r._$AA.parentNode,i=t===void 0?r._$AB:t._$AA;if(e===void 0){let o=n.insertBefore(jd(),i),s=n.insertBefore(jd(),i);e=new Tf(o,s,r,r.options)}else{let o=e._$AB.nextSibling,s=e._$AM,a=s!==r;if(a){let l;e._$AQ?.(r),e._$AM=r,e._$AP!==void 0&&(l=r._$AU)!==s._$AU&&e._$AP(l)}if(o!==i||a){let l=e._$AA;for(;l!==o;){let c=Bd(l).nextSibling;Bd(n).insertBefore(l,i),l=c}}}return e},Ke=(r,t,e=r)=>(r._$AI(t,e),r),Ff={},Ud=(r,t=Ff)=>r._$AH=t,Gd=r=>r._$AH,To=r=>{r._$AR(),r._$AA.remove()};var vi=(r,t)=>{let e=r._$AN;if(e===void 0)return!1;for(let n of e)n._$AO?.(t,!1),vi(n,t);return!0},Fo=r=>{let t,e;do{if((t=r._$AM)===void 0)break;e=t._$AN,e.delete(r),r=t}while(e?.size===0)},qd=r=>{for(let t;t=r._$AM;r=t){let e=t._$AN;if(e===void 0)t._$AN=e=new Set;else if(e.has(r))break;e.add(r),Hf(t)}};function zf(r){this._$AN!==void 0?(Fo(this),this._$AM=r,qd(this)):this._$AM=r}function Of(r,t=!1,e=0){let n=this._$AH,i=this._$AN;if(i!==void 0&&i.size!==0)if(t)if(Array.isArray(n))for(let o=e;o<n.length;o++)vi(n[o],!1),Fo(n[o]);else n!=null&&(vi(n,!1),Fo(n));else vi(this,r)}var Hf=r=>{r.type==Nn.CHILD&&(r._$AP??=Of,r._$AQ??=zf)},zo=class extends je{constructor(){super(...arguments),this._$AN=void 0}_$AT(t,e,n){super._$AT(t,e,n),qd(this),this.isConnected=t._$AU}_$AO(t,e=!0){t!==this.isConnected&&(this.isConnected=t,t?this.reconnected?.():this.disconnected?.()),e&&(vi(this,t),Fo(this))}setValue(t){if(Kd(this._$Ct))this._$Ct._$AI(t,this);else{let e=[...this._$Ct._$AH];e[this._$Ci]=t,this._$Ct._$AI(e,this,0)}}disconnected(){}reconnected(){}};var cr=new WeakMap,pr=yn(class extends zo{render(r){return b}update(r,[t]){let e=t!==this.G;return e&&this.rt(void 0),(e||this.lt!==this.ct)&&(this.G=t,this.ht=r.options?.host,this.rt(this.ct=r.element)),b}rt(r){if(this.G!==void 0)if(this.isConnected||(r=void 0),typeof this.G=="function"){let t=this.ht??globalThis,e=cr.get(t);e===void 0&&(e=new WeakMap,cr.set(t,e)),e.get(this.G)!==void 0&&this.G.call(this.ht,void 0),e.set(this.G,r),r!==void 0&&this.G.call(this.ht,r)}else this.G.value=r}get lt(){return typeof this.G=="function"?cr.get(this.ht??globalThis)?.get(this.G):this.G?.value}disconnected(){this.lt===this.ct&&this.rt(void 0)}reconnected(){this.rt(this.ct)}});var ut="main",Oo=r=>r&&r!==ut?{plan:r}:{};async function hr(r,t){return r.callWS({type:"homeplan3d/building/get",...Oo(t)})}async function Yd(r,t,e={}){return(await r.callWS({type:"homeplan3d/plans/create",name:t,...e.icon?{icon:e.icon}:{},...e.copyOf?{copy_of:e.copyOf}:{},...e.building?{building:e.building}:{}})).plan}async function wi(r,t,e){await r.callWS({type:"homeplan3d/plans/update",plan:t,...e})}async function Qd(r,t){await r.callWS({type:"homeplan3d/plans/order",plans:t})}async function Jd(r,t){await r.callWS({type:"homeplan3d/plans/delete",plan:t})}async function Xd(r,t){await r.callWS({type:"homeplan3d/plans/restore",plan:t})}async function Zd(r,t){await r.callWS({type:"homeplan3d/plans/locate",plan:t})}async function tc(r){return(await r.callWS({type:"homeplan3d/screens/list"})).screens}async function ec(r,t){return(await r.callWS({type:"homeplan3d/screens/reload",screen_id:t})).sent}async function nc(r,t=[]){await r.callService("homeplan3d","reload_screens",t.length?{templates:t}:{})}async function Ho(r,t){return(await r.callWS({type:"homeplan3d/image/get",image_id:t})).data}async function yi(r,t,e){await r.callWS({type:"homeplan3d/image/set",image_id:t,data:e})}async function ic(r,t){return(await r.callWS({type:"homeplan3d/history/list",...Oo(t)})).snapshots}async function oc(r,t){await r.callWS({type:"homeplan3d/history/snapshot",...Oo(t)})}async function sc(r,t,e){return(await r.callWS({type:"homeplan3d/history/restore",snapshot_id:t,...Oo(e)})).revision}function rc(r,t,e){return r.callWS({type:"homeplan3d/modules/review",pack_id:t,pending:e})}async function ac(r,t,e){await r.callWS({type:"homeplan3d/modules/approve",pack_id:t,sha:e})}async function $i(r,t){return r.callWS({type:"homeplan3d/packs/import",pack:t})}async function lc(r,t){await r.callWS({type:"homeplan3d/packs/remove",pack_id:t})}function dc(r){return r.callWS({type:"homeplan3d/backup/export"})}var Lf=25e5,Df=new Set(["source","signature","imported_at","approved","pending","licensee","instance"]);function Cf(r){let t={};for(let[e,n]of Object.entries(r))Df.has(e)||(t[e]=n);return t}async function cc(r,t){let{building:e,packs:n=[],main:i,plans:o}=t,s=o?{plans:o,...i?{main:i}:{}}:{},a={type:"homeplan3d/backup/import",building:e,packs:n,...s};if(!n.length||JSON.stringify(a).length<=Lf)return r.callWS(a);let l=await r.callWS({...a,packs:[]}),c=[...l.skipped],d=0;for(let p of n){let u=p,h=u.source===void 0?JSON.stringify(Cf(p)):typeof u.source=="string"?u.source:JSON.stringify(u.source);try{await $i(r,h),d++}catch(f){let _=f??{};c.push({id:p.id,reason:String(_.code??_.error?.code??"failed")})}}return{...l,packs:d,skipped:c}}async function ur(r){return r.callWS({type:"homeplan3d/diagnostics/get"})}async function pc(r,t){return r.callWS({type:"homeplan3d/diagnostics/set",enabled:t})}async function hc(r){return r.callWS({type:"homeplan3d/diagnostics/delete"})}async function uc(r){return r.callWS({type:"homeplan3d/voice/settings"})}async function fc(r,t){return r.callWS({type:"homeplan3d/voice/settings/set",sentences:t})}var mc="homeplan3d",Wf=new Set("alarm_control_panel assist_satellite automation binary_sensor button calendar camera climate conversation counter cover date datetime device_tracker event fan group humidifier image input_boolean input_button input_datetime input_number input_select input_text lawn_mower light lock media_player notify number person remote scene script select sensor siren stt sun switch text time timer todo tts update vacuum valve wake_word water_heater weather zone".split(" ")),Vf=/^([a-z_]+)\.[a-z0-9_]+$/,fr=r=>typeof r=="string"&&Wf.has(Vf.exec(r)?.[1]??"");function mr(r){if(Array.isArray(r))return r.filter(e=>!fr(e)).map(mr);if(!r||typeof r!="object")return fr(r)?null:r;let t=r;for(let e of Object.keys(t))if(fr(e))delete t[e];else if(/(^|_)(area|area_id|areas|device|device_id|devices)$/.test(e)&&t[e]!==null&&typeof t[e]!="boolean"&&typeof t[e]!="number")t[e]=Array.isArray(t[e])?[]:null;else{t[e]=mr(t[e]);let n=t[e];e==="show_if"&&n&&typeof n=="object"&&n.entity==null?t[e]=null:(e==="pictures"||e==="triggers")&&Array.isArray(n)&&(t[e]=n.filter(i=>!i||typeof i!="object"||i.entity!=null))}return t}function gc(r){let t=mr(structuredClone(r));t.energy={...t.energy,grid:null,solar:null,battery:null,battery_soc:null,tariff:null},t.presence=[];for(let e of t.floors)e.placements=[],e.background=null,e.rooms=e.rooms.map(n=>({...n,area_id:null})),e.furniture=e.furniture.map(n=>({...n,entity:null,power:null})),e.openings=e.openings.map(n=>({...n,cover:null,contact:null,tilt:null}));return t}function _c(r,t){return{format:mc,version:1,exported_at:new Date().toISOString(),building:t?gc(r):structuredClone(r)}}function Lo(r){let t;try{t=JSON.parse(r)}catch{throw new Error("not_json")}let e=t,n=e?.format===mc?e.building:t;if(!n||n.version!==1||!Array.isArray(n.floors)||!n.settings)throw new Error("not_plan");for(let i of n.floors)i.background=null;return un(n)}function bc(r){let t=new Set;for(let e of r.floors){e.background?.image_id&&t.add(e.background.image_id);for(let n of e.furniture)for(let i of n.pictures??[])i.image&&!/^https?:\/\//.test(i.image)&&!i.image.startsWith("camera:")&&t.add(i.image)}return[...t]}function gr(r,t){let e=URL.createObjectURL(new Blob([t],{type:"application/json"})),n=document.createElement("a");n.href=e,n.download=r,n.click(),setTimeout(()=>URL.revokeObjectURL(e),1e3)}function vc(r,t,e,n,i){let o=r.floors.find(p=>p.id===t);if(!o)return null;let s=gc({...r,floors:[o]}).floors[0],a=new Map,l=p=>{if(Array.isArray(p))p.forEach(l);else if(p&&typeof p=="object"){let u=p;typeof u.id=="string"&&u!==s&&!a.has(u.id)&&a.set(u.id,e(u.id.replace(/_[^_]*$/,"")||"item")),Object.values(u).forEach(l)}};l(s);let c=p=>typeof p=="string"?a.get(p)??p:Array.isArray(p)?p.map(c):p&&typeof p=="object"?Object.fromEntries(Object.entries(p).map(([u,h])=>[u,c(h)])):p;return{...c(s),id:e("floor"),name:n,elevation:i,ha_floor:null,start_view:null}}var at=(r,t,e,n,i="")=>z`<rect class=${i} x=${Math.min(r,e)} y=${Math.min(t,n)} width=${Math.abs(e-r)} height=${Math.abs(n-t)} />`,tt=(r,t,e,n,i="")=>z`<line class=${i} x1=${r} y1=${t} x2=${e} y2=${n} />`,gt=(r,t,e,n="")=>z`<circle class=${n} cx=${r} cy=${t} r=${e} />`,Do=(r,t,e,n,i="")=>z`<ellipse class=${i} cx=${r} cy=${t} rx=${e} ry=${n} />`;function _r(r,t,e){let n=[];for(let i=1;i<e;i++){let o=-r/2+r/e*i;n.push(tt(o,t/2,o,t/2-Math.min(.12,t*.3)))}return n}function wc(r,t,e,n){let i=Math.min(.24,t*.28),o=n?Math.min(.2,r*.12):0,s=[at(-r/2,-t/2,r/2,-t/2+i,"fp3d-sym-fill")];n&&s.push(at(-r/2,-t/2,-r/2+o,t/2,"fp3d-sym-fill"),at(r/2-o,-t/2,r/2,t/2,"fp3d-sym-fill"));let a=r-2*o;for(let l=1;l<e;l++){let c=-r/2+o+a/e*l;s.push(tt(c,-t/2+i,c,t/2-.02))}return s}function yc(r,t,e){let n=-r/2,i=r/2,o=-t/2,s=t/2,a=Math.max(.3,Math.min(.95,t*.5,r*(e?.34:.45))),l=Math.min(.24,a*.28),c=Math.min(.2,a*.24),d=[at(n,o,i,o+l,"fp3d-sym-fill"),at(n,o+l,n+l,s,"fp3d-sym-fill"),at(n+l,s-c,n+a,s,"fp3d-sym-fill")];e?d.push(at(i-l,o+l,i,s,"fp3d-sym-fill"),at(i-a,s-c,i-l,s,"fp3d-sym-fill")):d.push(at(i-c,o+l,i,o+a,"fp3d-sym-fill"));let p=e?i-a:i-c;d.push(tt(n+a,s-c,n+a,o+a),tt(n+a,o+a,p,o+a)),e&&d.push(tt(i-a,o+a,i-a,s-c));let u=n+l,h=e?i-l:i-c,f=Math.max(1,Math.round((h-u)/.62));for(let w=1;w<f;w++)d.push(tt(u+(h-u)/f*w,o+l,u+(h-u)/f*w,o+a));let _=o+a,v=s-c,g=v-_<.2?0:Math.max(1,Math.round((v-_)/.62));for(let w=0;w<g;w++){let y=_+(v-_)/g*w;d.push(tt(n+l,y,n+a,y)),e&&d.push(tt(i-a,y,i-l,y))}return d}function $c(r,t,e){switch(r){case"sofa":return wc(t,e,Math.max(1,Math.round((t-.4)/.62)),!0);case"armchair":return wc(t,e,1,!0);case"sofa_l":return yc(t,e,!1);case"sofa_u":return yc(t,e,!0);case"bench":return[at(-t/2,-e/2,t/2,-e/2+.08,"fp3d-sym-fill")];case"corner_bench":{let n=Math.min(.5,e*.4);return[at(-t/2,-e/2,t/2,-e/2+.08,"fp3d-sym-fill"),at(-t/2,-e/2,-t/2+.08,e/2,"fp3d-sym-fill"),tt(-t/2+n,-e/2+n,t/2,-e/2+n),tt(-t/2+n,-e/2+n,-t/2+n,e/2)]}case"chair":return[at(-t/2,-e/2,t/2,-e/2+.06,"fp3d-sym-fill")];case"office_chair":return[gt(0,.03,Math.min(t,e)*.36),at(-t*.35,-e/2+.02,t*.35,-e/2+.1,"fp3d-sym-fill")];case"bar_stool":case"table_round":return[gt(0,0,Math.min(t,e)*.42)];case"stool":return[at(-t/2+.04,-e/2+.04,t/2-.04,e/2-.04)];case"table":case"coffee_table":case"desk":{let n=[at(-t/2+.05,-e/2+.05,t/2-.05,e/2-.05)];return r==="desk"&&n.push(tt(-.3,-e/2+.1,.3,-e/2+.1,"fp3d-sym-strong")),n}case"bed":case"bunk_bed":{let n=t>1.2?2:1,i=(t-.2)/n,o=[at(-t/2,-e/2,t/2,-e/2+.07,"fp3d-sym-fill"),tt(-t/2,-e/2+(e-.1)*.36,t/2,-e/2+(e-.1)*.36)];for(let s=0;s<n;s++)o.push(at(-t/2+.13+i*s,-e/2+.12,-t/2+.07+i*(s+1),-e/2+.12+Math.min(.4,e*.18)));return o}case"nightstand":case"wardrobe":case"dresser":case"sideboard":case"tall_cabinet":case"kitchen":case"kitchen_wall":case"kitchen_tall":case"shelf":return _r(t,e,r==="nightstand"||r==="tall_cabinet"||r==="kitchen_tall"?1:Math.max(2,Math.round(t/.5)));case"coat_rack":return[at(-t/2,-e/2,t/2,-e/2+.03,"fp3d-sym-fill"),..._r(t,e,Math.max(2,Math.round(t/.5)))];case"island":return[tt(-t/2,e/2-.3,t/2,e/2-.3)];case"fridge":return[tt(-t/2+.06,e/2-.04,t/2-.06,e/2-.04,"fp3d-sym-strong")];case"stove":{let n=Math.min(t,e)*.14;return[gt(-t*.22,-e*.2,n),gt(t*.22,-e*.2,n*.8),gt(-t*.22,e*.2,n*.8),gt(t*.22,e*.2,n)]}case"sink":{let n=Math.min(.5,t-.2);return[at(-n/2,-e/2+.1,n/2,e/2-.08),gt(0,-e/2+.06,.025,"fp3d-sym-fill")]}case"dishwasher":return[tt(-t/2+.08,e/2-.05,t/2-.08,e/2-.05,"fp3d-sym-strong")];case"washer":case"dryer":return[gt(0,.05,Math.min(t,e)*.3),tt(-t/2,-e/2+.1,t/2,-e/2+.1)];case"bathtub":return[at(-t/2+.07,-e/2+.07,t/2-.07,e/2-.07),gt(-t/2+.14,0,.03,"fp3d-sym-fill")];case"shower":return[tt(-t/2,-e/2,t/2,e/2),tt(t/2,-e/2,-t/2,e/2),gt(0,0,.04)];case"wc":return[at(-t/2,-e/2,t/2,-e/2+Math.min(.18,e*.3),"fp3d-sym-fill"),Do(0,e*.1,t*.36,e*.3)];case"washbasin":return[Do(0,.03,t*.34,e*.3)];case"tv_board":return[tt(-Math.min(t*.4,.72),-e/2+.14,Math.min(t*.4,.72),-e/2+.14,"fp3d-sym-strong"),..._r(t,e,Math.max(2,Math.round(t/.6)))];case"tv_wall":return[tt(-t/2,0,t/2,0,"fp3d-sym-strong")];case"lamp_downlight":case"lamp_spot":return[gt(0,0,Math.min(t,e)*.45,"fp3d-sym-fill"),gt(0,0,Math.min(t,e)*1.4)];case"lamp_bollard":case"lamp_garden":return[gt(0,0,Math.min(t,e)*.5,"fp3d-sym-fill"),gt(0,0,Math.min(t,e)*1.6)];case"parking":return[at(-t/2+.08,-e/2+.08,t/2-.08,e/2-.08),tt(-t*.15,e/2-.5,0,e/2-.22,"fp3d-sym-strong"),tt(0,e/2-.22,t*.15,e/2-.5,"fp3d-sym-strong")];case"robot_vacuum":return[at(-t*.45,-e/2,t*.45,-e/2+e*.3,"fp3d-sym-fill"),gt(0,e*.14,Math.min(t,e)*.47)];case"radiator":{let n=[],i=Math.max(3,Math.round(t/.1));for(let o=1;o<i;o++)n.push(tt(-t/2+t/i*o,-e/2,-t/2+t/i*o,e/2));return n}case"lamp_fan":{let n=Math.min(t,e)/2,i=[gt(0,0,.12,"fp3d-sym-fill"),gt(0,0,n)];for(let o=0;o<4;o++){let s=o/4*Math.PI*2+Math.PI/4;i.push(tt(Math.cos(s)*.13,Math.sin(s)*.13,Math.cos(s)*n*.95,Math.sin(s)*n*.95,"fp3d-sym-strong"))}return i}case"lamp_panel":return[at(-t/2+.03,-e/2+.03,t/2-.03,e/2-.03,"fp3d-sym-fill")];case"lamp_uplight":case"lamp_ceiling":case"lamp_pendant":case"lamp_floor":case"lamp_table":{let n=Math.min(t,e)/2,i=[gt(0,0,n*.9,"fp3d-sym-fill"),gt(0,0,n*.3)];if(r==="lamp_ceiling"||r==="lamp_pendant")for(let o=0;o<8;o++){let s=o/8*Math.PI*2;i.push(tt(Math.cos(s)*n*1.05,Math.sin(s)*n*1.05,Math.cos(s)*n*1.35,Math.sin(s)*n*1.35))}return i}case"lamp_wall":return[at(-t/2,-e/2,t/2,-e/2+.03,"fp3d-sym-fill"),Do(0,.01,t*.4,e*.4)];case"led_strip":return[tt(-t/2,0,t/2,0,"fp3d-sym-strong")];case"wall_switch":case"wall_socket":return[at(-t/2,-e/2,t/2,e/2,"fp3d-sym-fill"),Do(0,e/2,t/2+.06,.09)];case"plant":return[gt(0,0,Math.min(t,e)*.46),gt(0,0,Math.min(t,e)*.25)];case"rug":return[at(-t/2+.1,-e/2+.1,t/2-.1,e/2-.1)];case"stairs":{let n=Math.max(3,Math.round(e/.26)),i=[];for(let o=1;o<n;o++)i.push(tt(-t/2,e/2-e/n*o,t/2,e/2-e/n*o));return i.push(tt(0,e/2-.1,0,-e/2+.25,"fp3d-sym-strong"),tt(-.15,-e/2+.45,0,-e/2+.25,"fp3d-sym-strong"),tt(.15,-e/2+.45,0,-e/2+.25,"fp3d-sym-strong")),i}case"stairs_u":{let{steps1:n,steps2:i,fw:o,landing:s,run:a}=Ul(t,e,2.75),l=-e/2+s,c=-t/2+o,d=t/2-o,p=[tt(-t/2,l,c,l),tt(c,l,c,e/2),tt(d,l,d,e/2)];for(let v=1;v<n;v++)p.push(tt(-t/2,e/2-a*v,c,e/2-a*v));for(let v=1;v<=i;v++)p.push(tt(d,l+a*v,t/2,l+a*v));let u=(-t/2+c)/2,h=(d+t/2)/2,f=-e/2+s/2,_=e/2-.15;return p.push(tt(u,e/2-.1,u,f,"fp3d-sym-strong"),tt(u,f,h,f,"fp3d-sym-strong"),tt(h,f,h,_,"fp3d-sym-strong"),tt(h-.15,_-.2,h,_,"fp3d-sym-strong"),tt(h+.15,_-.2,h,_,"fp3d-sym-strong")),p}default:{let n=lt(r);return n?Nf(n,t,e):b}}}function Nf(r,t,e){return r.symbol?.length?r.symbol.map(n=>n.shape==="rect"?at((n.x-n.w/2)*t,(n.z-n.d/2)*e,(n.x+n.w/2)*t,(n.z+n.d/2)*e,n.fill?"fp3d-sym-fill":""):n.shape==="circle"?gt(n.x*t,n.z*e,n.r*Math.min(t,e)):tt(n.x1*t,n.z1*e,n.x2*t,n.z2*e,n.strong?"fp3d-sym-strong":"")):r.parts.filter(n=>n.w<.98||n.d<.98).map(n=>n.shape==="cyl"&&(n.axis??"y")==="y"?gt(n.x*t,n.z*e,Math.min(n.w*t,n.d*e)/2):at((n.x-n.w/2)*t,(n.z-n.d/2)*e,(n.x+n.w/2)*t,(n.z+n.d/2)*e))}var yt=(r,t)=>[r[0]-t[0],r[1]-t[1]],Me=(r,t)=>[r[0]+t[0],r[1]+t[1]],oe=(r,t)=>[r[0]*t,r[1]*t],jn=(r,t)=>r[0]*t[0]+r[1]*t[1],$n=(r,t)=>r[0]*t[1]-r[1]*t[0],xi=r=>Math.hypot(r[0],r[1]),Zt=r=>{let t=xi(r)||1;return[r[0]/t,r[1]/t]},vr=r=>[-r[1],r[0]],xc=r=>[r[1],-r[0]];function Ot(r,t,e=[]){let n=t.eps??.005,i=[],o=e.filter(S=>Math.hypot(S.b[0]-S.a[0],S.b[1]-S.a[1])>.05),s=[],a=S=>{for(let R=0;R<s.length;R++)if(Math.abs(s[R][0]-S[0])<=n&&Math.abs(s[R][1]-S[1])<=n)return R;return s.push([S[0],S[1]]),s.length-1},l=[];for(let S of r){let R=S.points;if(R.length<3||Math.abs(Et(R))<1e-6)continue;let C=Et(R)>0,T=R.map(a);for(let O=0;O<R.length;O++){let W=T[O],L=T[(O+1)%R.length];W!==L&&l.push(C?{u:W,v:L,room:S.id,edge:O,forward:!0}:{u:L,v:W,room:S.id,edge:O,forward:!1})}}let c=o.map(S=>[a(S.a),a(S.b)]),d=new Set;for(let S of r){let R=S.points;R.length<3||(S.wall_splits??[]).forEach((C,T)=>{if(!C||T>=R.length)return;let O=R[T],W=yt(R[(T+1)%R.length],O),L=xi(W);for(let U of C)U>n&&U<L-n&&d.add(a(Me(O,oe(W,U/L))))})}let p=[];for(let S of l){let R=s[S.u],C=s[S.v],T=yt(C,R),O=xi(T),W=oe(T,1/O),L=[];for(let G=0;G<s.length;G++){if(G===S.u||G===S.v)continue;let j=yt(s[G],R),Y=jn(j,W);Y<=n||Y>=O-n||Math.abs($n(W,j))<=n&&L.push({t:Y,id:G})}L.sort((G,j)=>G.t-j.t);let U=[{t:0,id:S.u},...L,{t:O,id:S.v}];for(let G=0;G+1<U.length;G++){let j=U[G],Y=U[G+1],X=S.forward?j.t:O-Y.t,K=S.forward?Y.t:O-j.t;p.push({u:j.id,v:Y.id,room:S.room,edge:S.edge,t0:X,t1:K})}}let u=new Map;for(let S of p){let R=S.u<S.v?`${S.u}-${S.v}`:`${S.v}-${S.u}`,C=u.get(R);C||u.set(R,C=[]),C.push(S)}let h=S=>({room_id:S.room,edge:S.edge,t0:S.t0,t1:S.t1}),f=new Map;for(let S of p){let R=`${S.room}:${S.edge}`;f.set(R,[...f.get(R)??[],S.t0].sort((C,T)=>C-T))}let _=S=>{let R=r.find(T=>T.id===S.room)?.wall_heights?.[S.edge];if(!Array.isArray(R))return R;let C=f.get(`${S.room}:${S.edge}`)??[];return R[C.indexOf(S.t0)]??null},v=S=>{let R=S.map(_).filter(T=>typeof T=="number"&&T>0);if(R.length)return Math.min(...R);let C=S.map(T=>r.find(O=>O.id===T.room)?.ceiling_height);return C.every(T=>typeof T=="number"&&T>0)?Math.max(...C):void 0},g=S=>{let R=S.map(C=>r.find(T=>T.id===C.room)?.wall_thickness?.[C.edge]).filter(C=>typeof C=="number"&&C>0);return R.length?Math.max(...R):void 0},w=S=>{for(let R of S){let C=r.find(L=>L.id===R.room),T=C?.wall_slopes?.[R.edge];if(!C||!T)continue;let O=C.points[R.edge],W=C.points[(R.edge+1)%C.points.length];return{p:[O[0],O[1]],q:[W[0],W[1]],h0:Math.max(.05,T[0]),h1:Math.max(.05,T[1])}}},y=S=>S.some(R=>_(R)===0),x=S=>{let R=w(S);return R?{height:Math.max(R.h0,R.h1),slope:R}:{height:v(S)}},M=[],I=[],$=[];for(let S of u.values()){let R=S[0],C=S.find(T=>T!==R&&T.u===R.v&&T.v===R.u&&T.room!==R.room);for(let T of S)T!==R&&T!==C&&T.room!==R.room&&i.push(`overlap:${R.room}:${T.room}`);if(y(C?[R,C]:[R])){C&&M.push([R.room,C.room]),I.push(C?[h(R),h(C)]:[h(R)]);continue}if(C){let T=g([R,C])??t.interior;$.push({a:R.u,b:R.v,left:T/2,right:T/2,exterior:!1,roomLeft:R.room,roomRight:C.room,sources:[h(R),h(C)],...x([R,C])})}else $.push({a:R.u,b:R.v,left:0,right:g([R])??t.exterior,exterior:!0,roomLeft:R.room,roomRight:null,sources:[h(R)],...x([R])})}let A=S=>Zt(yt(s[S.b],s[S.a]));for(let S of $){if(S.exterior||S.free)continue;let R=new Set;for(let T of[S.a,S.b])for(let O of $)!O.exterior||O.free||O.a!==T&&O.b!==T||Math.abs($n(A(S),A(O)))>1e-6||(O.roomLeft===S.roomLeft?R.add("left"):O.roomLeft===S.roomRight&&R.add("right"));if(R.size!==1)continue;let C=S.left+S.right;R.has("left")?(S.left=0,S.right=C):(S.left=C,S.right=0)}let H=new Map;for(let S of $)!S.exterior&&!S.free&&S.left+S.right>0&&(S.left===0||S.right===0)&&H.set(S,S.left===0?-1:1);for(let S=!0;S;){S=!1;for(let R of $){if(R.exterior||R.free||H.has(R)||R.left!==R.right||R.left<=0)continue;let C=new Set;for(let W of[R.a,R.b]){let L=$.filter(j=>j!==R&&!j.free&&(j.a===W||j.b===W)&&Math.abs($n(A(R),A(j)))<=1e-6);if(L.length!==1||L[0].exterior)continue;let U=H.get(L[0]);if(!U)continue;let G=A(R)[0]*A(L[0])[0]+A(R)[1]*A(L[0])[1];C.add(G>0?U:-U)}if(C.size!==1)continue;let T=R.left+R.right,O=[...C][0];R.left=O===1?T:0,R.right=O===1?0:T,H.set(R,O),S=!0}}o.forEach((S,R)=>{let[C,T]=c[R];if(C===T)return;let O=[(S.a[0]+S.b[0])/2,(S.a[1]+S.b[1])/2],W=r.find(Y=>Y.points.length>=3&&B(O,Y.points))?.id??null,L=(S.thickness??t.interior)/2,U=typeof S.height=="number"&&S.height>0?S.height:void 0,G=S.slope,j=G?{p:[S.a[0],S.a[1]],q:[S.b[0],S.b[1]],h0:Math.max(.05,G[0]),h1:Math.max(.05,G[1])}:void 0;$.push({free:S.id,a:C,b:T,left:L,right:L,exterior:!1,roomLeft:W,roomRight:W,sources:[],...j?{height:Math.max(j.h0,j.h1),slope:j}:{height:U}})}),$=jf($,s,d);let E=Uf($,s);return{walls:$.map((S,R)=>{let C=s[S.a],T=s[S.b],O=E.get(`${R}:a`),W=E.get(`${R}:b`),L=Gf([O.right,W.left,T,W.right,O.left,C],1e-6);return{id:Bf(C,T),a:[C[0],C[1]],b:[T[0],T[1]],left:S.left,right:S.right,exterior:S.exterior,roomLeft:S.roomLeft,roomRight:S.roomRight,sources:S.sources,footprint:L,...S.free?{free:S.free}:{},...S.height!==void 0?{height:S.height}:{},...S.slope?{slope:S.slope}:{}}}),warnings:[...new Set(i)],open:M,noWalls:I}}function Bf(r,t){let e=o=>Math.round(o*100),[n,i]=r[0]<t[0]||r[0]===t[0]&&r[1]<=t[1]?[r,t]:[t,r];return`w_${e(n[0])}_${e(n[1])}_${e(i[0])}_${e(i[1])}`}function br(r){return{...r,a:r.b,b:r.a,left:r.right,right:r.left,roomLeft:r.roomRight,roomRight:r.roomLeft}}function jf(r,t,e=new Set){let n=r.slice(),i=!0;for(;i;){i=!1;let o=new Map;n.forEach((s,a)=>{for(let l of[s.a,s.b]){let c=o.get(l);c||o.set(l,c=[]),c.push(a)}});for(let[s,a]of o){if(a.length!==2||e.has(s))continue;let l=n[a[0]],c=n[a[1]],d=l.b!==s&&c.a!==s;if(l.b!==s&&(l=br(l)),c.a!==s&&(c=br(c)),l.a===c.b)continue;let p=Zt(yt(t[l.b],t[l.a])),u=Zt(yt(t[c.b],t[c.a]));if(Math.abs($n(p,u))>1e-6||jn(p,u)<=0||l.free||c.free||l.height!==c.height||l.slope||c.slope||l.exterior!==c.exterior||l.roomLeft!==c.roomLeft||l.roomRight!==c.roomRight||Math.abs(l.left-c.left)>1e-9||Math.abs(l.right-c.right)>1e-9)continue;let h={...l,b:c.b,sources:Kf(l.sources,c.sources)},f=d?br(h):h,_=n.filter((v,g)=>g!==a[0]&&g!==a[1]);_.push(f),n.length=0,n.push(..._),i=!0;break}}return n}function Kf(r,t){let e=r.map(n=>({...n}));for(let n of t){let i=e.find(o=>o.room_id===n.room_id&&o.edge===n.edge&&(Math.abs(o.t1-n.t0)<1e-6||Math.abs(n.t1-o.t0)<1e-6));i?(i.t0=Math.min(i.t0,n.t0),i.t1=Math.max(i.t1,n.t1)):e.push({...n})}return e}function Uf(r,t){let e=new Map;r.forEach((i,o)=>{let s=Zt(yt(t[i.b],t[i.a])),a=[[i.a,{key:`${o}:a`,d:s,left:i.left,right:i.right,angle:Math.atan2(s[1],s[0])}],[i.b,{key:`${o}:b`,d:oe(s,-1),left:i.right,right:i.left,angle:Math.atan2(-s[1],-s[0])}]];for(let[l,c]of a){let d=e.get(l);d||e.set(l,d=[]),d.push(c)}});let n=new Map;for(let[i,o]of e){let s=t[i];o.sort((c,d)=>c.angle-d.angle);let a=c=>({left:Me(s,oe(vr(c.d),c.left)),right:Me(s,oe(xc(c.d),c.right))});for(let c of o)n.set(c.key,a(c));if(o.length<2)continue;let l=4*Math.max(...o.map(c=>Math.max(c.left,c.right)))+1e-9;for(let c=0;c<o.length;c++){let d=o[c],p=o[(c+1)%o.length],u=Me(s,oe(vr(d.d),d.left)),h=Me(s,oe(xc(p.d),p.right)),f=$n(d.d,p.d);if(Math.abs(f)<1e-4)continue;let _=$n(yt(h,u),p.d)/f,v=Me(u,oe(d.d,_));xi(yt(v,s))>l||(n.get(d.key).left=v,n.get(p.key).right=v)}}return n}function Gf(r,t){let e=r.filter((i,o)=>xi(yt(i,r[(o+1)%r.length]))>t),n=!0;for(;n&&e.length>3;){n=!1;for(let i=0;i<e.length;i++){let o=e[(i+e.length-1)%e.length],s=e[i],a=e[(i+1)%e.length],l=yt(s,o),c=yt(a,s);if(Math.abs($n(Zt(l),Zt(c)))<1e-7&&jn(l,c)>0){e=e.filter((d,p)=>p!==i),n=!0;break}}}return e}function Ue(r,t,e){let n=r.points[t],i=r.points[(t+1)%r.points.length],o=Zt(yt(i,n));return Me(n,oe(o,e))}function qf(r,t){let e=yt(r.b,r.a),n=vr(Zt(e)),i=a=>t.some(l=>l.points.length>=3&&B(a,l.points)),o=0,s=0;for(let a of[.2,.5,.8]){let l=Me(r.a,oe(e,a));i(Me(l,oe(n,r.left+.2)))&&o++,i(yt(l,oe(n,r.right+.2)))&&s++}return o>=2&&s===0?!0:s>=2&&o===0?!1:null}function kc(r,t,e,n){let i=r.wall?e.find(s=>s.id===r.wall):void 0;if(!i||Math.hypot(i.b[0]-i.a[0],i.b[1]-i.a[1])<.05)return!1;let o=(i.thickness??n)/2;return qf({a:i.a,b:i.b,left:o,right:o},t)===!1}function Ge(r,t,e){if(r.wall){let i=e.find(a=>a.id===r.wall);if(!i||Math.hypot(i.b[0]-i.a[0],i.b[1]-i.a[1])<.05)return null;let o=Zt(yt(i.b,i.a));return{room:{id:r.room_id,name:"",area_id:null,points:[i.a,i.b,Me(i.a,[-o[1],o[0]])]},edge:0}}let n=t.find(i=>i.id===r.room_id);return n&&r.edge<n.points.length?{room:n,edge:r.edge}:null}function ki(r,t,e){if(!t.wall)return Sc(r,e.room,e.edge,t.offset);let n=r.find(o=>o.free===t.wall);if(!n)return null;let i=Ue(e.room,0,t.offset);return{wall:n,s:jn(yt(i,n.a),Zt(yt(n.b,n.a)))}}function Yf(r,t,e){if(t.free)return null;let n=e?t.b:t.a,i=Zt(yt(t.b,t.a)),o=a=>Math.hypot(a[0]-n[0],a[1]-n[1])<.001,s=null;for(let a of r)if(!(a===t||!(o(a.a)||o(a.b)))){if(s||a.exterior!==t.exterior||a.free||!o(e?a.a:a.b)||jn(Zt(yt(a.b,a.a)),i)<.9999||Math.abs(a.left-t.left)>.001||Math.abs(a.right-t.right)>.001)return null;s=a}return s}function Mc(r,t,e){return[0,Math.hypot(t.points[(e+1)%t.points.length][0]-t.points[e][0],t.points[(e+1)%t.points.length][1]-t.points[e][1])].map(i=>{let o=Sc(r,t,e,i);if(!o)return 0;let s=Math.hypot(o.wall.b[0]-o.wall.a[0],o.wall.b[1]-o.wall.a[1]),a=o.s>s/2;if(Math.abs(o.s-(a?s:0))>.001)return 0;let l=Yf(r,o.wall,a);return l?Math.hypot(l.b[0]-l.a[0],l.b[1]-l.a[1]):0})}function Sc(r,t,e,n){for(let i of r){if(!i.sources.find(a=>a.room_id===t.id&&a.edge===e&&n>=a.t0-1e-6&&n<=a.t1+1e-6))continue;let s=Ue(t,e,n);return{wall:i,s:jn(yt(s,i.a),Zt(yt(i.b,i.a)))}}return null}function wr(r,t){let e=Et(t)>0?1:-1,n=[...r];for(let i=0;i<t.length&&n.length;i++){let o=t[i],s=t[(i+1)%t.length],a=c=>e*((s[0]-o[0])*(c[1]-o[1])-(s[1]-o[1])*(c[0]-o[0])),l=n;n=[];for(let c=0;c<l.length;c++){let d=l[c],p=l[(c+1)%l.length],u=a(d),h=a(p);if(u>=0&&n.push(d),u>=0!=h>=0){let f=u/(u-h);n.push([d[0]+(p[0]-d[0])*f,d[1]+(p[1]-d[1])*f])}}}return n}var Pc=r=>r.length>=3?Math.abs(Pt(r)):0;function Qf(r,t){return r.exterior?0:r.roomLeft===t?r.left:r.roomRight===t?r.right:0}function Ec(r,t,e){let n=Pc(r.points);if(r.points.length<3)return n;let{walls:i}=Ot(t.rooms,e,t.walls??[]),o=n,s=i.filter(a=>!a.free&&(a.roomLeft===r.id||a.roomRight===r.id));for(let a of i){let l=[(a.a[0]+a.b[0])/2,(a.a[1]+a.b[1])/2];if((a.free?!B(l,r.points):!s.includes(a))||(o-=Pc(wr(r.points,a.footprint)),!a.free))continue;let c=Math.hypot(a.b[0]-a.a[0],a.b[1]-a.a[1]);if(c<.2)continue;let d=[(a.b[0]-a.a[0])/c,(a.b[1]-a.a[1])/c],p=null;for(let u of s){let h=Math.hypot(u.b[0]-u.a[0],u.b[1]-u.a[1]);if(h<.2)continue;let f=[(u.b[0]-u.a[0])/h,(u.b[1]-u.a[1])/h];if(Math.abs(d[0]*f[1]-d[1]*f[0])>.05)continue;let _=Math.abs((l[0]-u.a[0])*f[1]-(l[1]-u.a[1])*f[0]),v=(a.a[0]-u.a[0])*f[0]+(a.a[1]-u.a[1])*f[1],g=(a.b[0]-u.a[0])*f[0]+(a.b[1]-u.a[1])*f[1],w=Math.min(h,Math.max(v,g))-Math.max(0,Math.min(v,g)),y=_-(a.left+a.right)/2-Qf(u,r.id);w>.1&&y>0&&_<1&&(!p||y<p.gap)&&(p={gap:y,overlap:w})}p&&(o-=p.gap*p.overlap)}return Math.max(0,o)}function yr(r,t){return t==="metric"||t==="imperial"?t:r?.config?.unit_system?.length==="mi"?"imperial":"metric"}function Ic(r,t){return String(Number(r.toFixed(t)))}function xn(r,t=2){let e=r<0?"-":"",n=Math.round(Math.abs(r)/.0254*(t>=2?10:1))/(t>=2?10:1),i=Math.floor(n/12+1e-9),o=n-i*12,s=Ic(o,t>=2?1:0);return i?o<.05?`${e}${i}'`:`${e}${i}' ${s}"`:`${e}${s}"`}function $r(r,t){let e=r.trim().toLowerCase().replace(/,/g,".").replace(/[′’]/g,"'").replace(/[″”“]/g,'"').replace(/''/g,'"');if(!e)return null;let n=/(-?\d+(?:\.\d+)?|-?\.\d+)\s*(feet|foot|ft|'|inches|inch|in|"|mm|cm|m)?/g,i=0,o=!1,s=!1,a=e;for(let l of e.matchAll(n)){let c=Number(l[1]);if(!Number.isFinite(c))return null;let d=l[2];o=!0,a=a.replace(l[0],""),d==="feet"||d==="foot"||d==="ft"||d==="'"?(i+=c*.3048,s=!0):d==="inches"||d==="inch"||d==="in"||d==='"'?i+=c*.0254:d==="mm"?i+=c/1e3:d==="cm"?i+=c/100:d==="m"?i+=c:i+=t==="imperial"?c*(s?.0254:.3048):c}return!o||/[^\s+]/.test(a)?null:i}function Ac(r,t,e){return t==="imperial"?xn(r):`${e(r)} m`}function Rc(r,t,e){return t==="imperial"?`${Ic(r/(.3048*.3048),1)} ft\xB2`:`${e(r)} m\xB2`}function Mi(r,t){return t==="imperial"?r.replace(/\((?:m|cm)([,)])/g,"(ft$1").replace(/\s(?:m|cm)$/," ft"):r}var Jf=.05,Xf=.2,Zf=.12;function tm(r){let t=[];return r.forEach((e,n)=>{let i=e.points;if(i.length<3)return;let o=Et(i)>=0;for(let s=0;s<i.length;s++){let a=i[s],l=i[(s+1)%i.length],c=l[0]-a[0],d=l[1]-a[1],p=Math.hypot(c,d);if(p<.05)continue;let u=[c/p,d/p],h=o?[u[1],-u[0]]:[-u[1],u[0]];(u[1]<-1e-9||Math.abs(u[1])<=1e-9&&u[0]<0)&&(u=[-u[0],-u[1]]);let f=[-u[1],u[0]],_=a[0]*u[0]+a[1]*u[1],v=l[0]*u[0]+l[1]*u[1];t.push({room:n,index:s,dir:u,normal:f,offset:a[0]*f[0]+a[1]*f[1],outside:h[0]*f[0]+h[1]*f[1]>0?1:-1,t0:Math.min(_,v),t1:Math.max(_,v)})}}),t}function Tc(r,t=.6){let e=tm(r),n=e.map((d,p)=>p),i=d=>n[d]===d?d:n[d]=i(n[d]),o=[];for(let d=0;d<e.length;d++)for(let p=d+1;p<e.length;p++){let u=e[d],h=e[p];if(u.room===h.room||Math.abs(u.dir[0]*h.dir[1]-u.dir[1]*h.dir[0])>Jf||u.outside===h.outside)continue;let f=(h.offset-u.offset)*u.outside;f>t||f<-Zf||Math.abs(f)<1e-4||Math.min(u.t1,h.t1)-Math.max(u.t0,h.t0)<Xf||(o.push(Math.round(f*1e3)/1e3),n[i(d)]=i(p))}if(!o.length)return{rooms:r.map(d=>({...d,points:d.points.map(p=>[p[0],p[1]])})),gaps:o};let s=new Map;e.forEach((d,p)=>{let u=i(p);if(u===p&&!e.some((f,_)=>_!==p&&i(_)===p))return;let h=s.get(u)??[];h.push(p),s.set(u,h)});let a=r.map(d=>d.points.map(()=>new Map));for(let[d,p]of s){let u=p.reduce((h,f)=>h+e[f].offset,0)/p.length;for(let h of p){let f=e[h],_=u-f.offset,v=[f.normal[0]*_,f.normal[1]*_],g=r[f.room].points.length;a[f.room][f.index].set(d,v),a[f.room][(f.index+1)%g].set(d,v)}}let l=d=>Math.round(d*1e3)/1e3;return{rooms:r.map((d,p)=>({...d,points:d.points.map((u,h)=>{let f=u[0],_=u[1];for(let[v,g]of a[p][h].values())f+=v,_+=g;return[l(f),l(_)]})})),gaps:o}}function Fc(r){let t=r.filter(n=>n>.04).sort((n,i)=>n-i);if(!t.length)return null;let e=t[Math.floor(t.length/2)];return Math.min(.5,Math.max(.08,Math.round(e*100)/100))}function zc(r,t=.05,e=.5){let n=r.map(o=>({...o,points:o.points.map(s=>[s[0],s[1]])})),i=0;for(let o=0;o<4;o++){let s=(l,c)=>n.reduce((d,p)=>d+p.points.filter(u=>Math.abs(u[l]-c)<1e-6).length,0),a=!1;for(let l of n)for(let c=0;c<l.points.length;c++){let d=l.points[c],p=l.points[(c+1)%l.points.length],u=Math.abs(p[0]-d[0]),h=Math.abs(p[1]-d[1]),f=h>1e-6&&h<=t&&u>=e?1:u>1e-6&&u<=t&&h>=e?0:null;if(f===null)continue;let[_,v]=s(f,d[f])>=s(f,p[f])?[d[f],p[f]]:[p[f],d[f]];for(let g of n)for(let w of g.points)Math.abs(w[f]-v)<1e-6&&(w[f]=_);i++,a=!0}if(!a)break}return{rooms:n,fixed:i}}var em=.25,Co=r=>Math.round(r*1e3)/1e3;function xr(r,t,e,n,i){let o=r.rooms.find(s=>s.points.length>=3&&B([t,e],s.points));return!o||B([n,i],o.points)?[n,i]:B([n,e],o.points)?[n,e]:B([t,i],o.points)?[t,i]:[t,e]}function Se(r,t,e,n){let i=Math.hypot(n[0]-e[0],n[1]-e[1]);if(i<.01)return!1;let o=[(n[0]-e[0])/i,(n[1]-e[1])/i],s=l=>Math.abs(-(l[0]-e[0])*o[1]+(l[1]-e[1])*o[0]),a=l=>(l[0]-e[0])*o[0]+(l[1]-e[1])*o[1];return r.rooms.some(l=>l.id!==t&&l.points.some((c,d)=>{let p=l.points[(d+1)%l.points.length];return s(c)>.02||s(p)>.02?!1:Math.min(i,Math.max(a(c),a(p)))-Math.max(0,Math.min(a(c),a(p)))>.05}))}function kr(r,t,e,n,i,o=.05){let s=r.rooms.find(u=>u.points.length>=3&&B([t.x,t.z],u.points));if(!s)return[e,n];let a=s.points,l=Et(a)>=0?1:-1,c=Xt({...t}),d=e,p=n;for(let u=0;u<2;u++){let h=Xt({...t,x:d,z:p});for(let f=0;f<a.length;f++){let _=a[f],v=a[(f+1)%a.length],g=Math.hypot(v[0]-_[0],v[1]-_[1]);if(g<.05)continue;let w=[(v[0]-_[0])/g,(v[1]-_[1])/g],y=[-w[1]*l,w[0]*l],x=Se(r,s.id,_,v)?i/2:0,M=0;h.forEach((I,$)=>{let A=(I[0]-_[0])*w[0]+(I[1]-_[1])*w[1];if(A<-.01||A>g+.01)return;let H=(I[0]-_[0])*y[0]+(I[1]-_[1])*y[1]-x,E=c[$];(E[0]-_[0])*y[0]+(E[1]-_[1])*y[1]-x<-o||H<M&&(M=H)}),M<-1e-4&&(d-=y[0]*M,p-=y[1]*M)}}return[Co(d),Co(p)]}function Si(r,t,e,n=em){let i=r.rooms.find(c=>c.points.length>=3&&B([t.x,t.z],c.points));if(!i)return null;let o=i.points,s=Et(o)>=0?1:-1,a=e/2,l=null;for(let c=0;c<o.length;c++){let d=o[c],p=o[(c+1)%o.length],u=Math.hypot(p[0]-d[0],p[1]-d[1]);if(u<.3)continue;let h=[(p[0]-d[0])/u,(p[1]-d[1])/u],f=[-h[1]*s,h[0]*s],_=(t.x-d[0])*h[0]+(t.z-d[1])*h[1];if(_<0||_>u)continue;let g=r.rooms.some(A=>A.id!==i.id&&A.points.some((H,E)=>{let D=A.points[(E+1)%A.points.length],S=Math.abs((H[0]-d[0])*f[0]+(H[1]-d[1])*f[1]),R=Math.abs((D[0]-d[0])*f[0]+(D[1]-d[1])*f[1]);return S<.02&&R<.02}))?a:0,w=(t.x-d[0])*f[0]+(t.z-d[1])*f[1]-g,y=Math.atan2(-f[0],f[1])*180/Math.PI,x=A=>Math.abs((t.rotation-A+540)%360-180),I=[{rotation:y,extent:t.d/2},{rotation:y+90,extent:t.w/2},{rotation:y-90,extent:t.w/2}].reduce((A,H)=>x(H.rotation)<x(A.rotation)?H:A);if(x(I.rotation)>50)continue;let $=w-I.extent;Math.abs($)>n||l&&Math.abs($)>=Math.abs(l.gap)||(l={x:Co(t.x-f[0]*$),z:Co(t.z-f[1]*$),rotation:(Math.round(I.rotation)%360+360)%360,gap:$})}return l?{x:l.x,z:l.z,rotation:l.rotation}:null}function qe(r,t){let e=r.points,n=e[t],i=e[(t+1)%e.length],o=Math.hypot(i[0]-n[0],i[1]-n[1])||1,s=[(i[0]-n[0])/o,(i[1]-n[1])/o],a=[-s[1],s[0]],l=[(n[0]+i[0])/2,(n[1]+i[1])/2];B([l[0]+a[0]*.02,l[1]+a[1]*.02],e)||(a=[-a[0],-a[1]]);let c=[a[1],-a[0]];return{a:n,b:i,u:s,n:a,length:o,rightward:s[0]*c[0]+s[1]*c[1]>0}}function _t(r,t){let e=t[0]-r.a[0],n=t[1]-r.a[1];return{s:e*r.u[0]+n*r.u[1],d:e*r.n[0]+n*r.n[1]}}function me(r,t,e){return[r.a[0]+r.u[0]*t+r.n[0]*e,r.a[1]+r.u[1]*t+r.n[1]*e]}var nm=.45;function Kn(r,t){let e=[];for(let n of t.openings){if(n.wall)continue;let i=t.rooms.find(a=>a.id===n.room_id);if(!i||n.edge>=i.points.length)continue;let{s:o,d:s}=_t(r,Ue(i,n.edge,n.offset));Math.abs(s)>.4||o<-.05||o>r.length+.05||e.push(im(n,o))}return e}function im(r,t){return{kind:"opening",id:r.id,s0:t-r.width/2,s1:t+r.width/2,y0:r.sill,y1:r.sill+r.height,d:0}}function Ye(r,t,e,n=nm){let i=[];for(let o of t.furniture){if(o.type==="stairwell"||o.type==="parking")continue;let s=B([o.x,o.z],e.points),a=Xt(o).map(h=>_t(r,h)),l=Math.min(...a.map(h=>h.d)),c=Math.min(...a.map(h=>h.s)),d=Math.max(...a.map(h=>h.s)),p=_t(r,[o.x,o.z]);if(!s&&p.d<=0||p.d<=0||l>n||l<-.3||d<.02||c>r.length-.02)continue;let u=Vt(t,o);i.push({kind:"furniture",id:o.id,s0:c,s1:d,y0:u,y1:u+o.h,d:l})}return i}function Wo(r,t,e){let n=i=>Math.round(i*1e3)/1e3;return{x:n(t.x+r.u[0]*e),z:n(t.z+r.u[1]*e)}}var Mr=.3;function se(r,t){let e=r.from?t(r.from):null,n=r.to?t(r.to):null,i=r.height??Mr,o=[];if(r.heights)e&&o.push([e.x,e.y,e.z]),r.points.forEach(([s,a],l)=>o.push([s,r.heights?.[l]??i,a])),n&&o.push([n.x,n.y,n.z]);else{if(!e||!n)return[];o.push([e.x,e.y,e.z],[e.x,i,e.z]);for(let[s,a]of r.points)o.push([s,i,a]);o.push([n.x,i,n.z],[n.x,n.y,n.z])}return o.filter((s,a)=>a===0||Vo(s,o[a-1])>.001)}function Vo(r,t){return Math.hypot(t[0]-r[0],t[1]-r[1],t[2]-r[2])}function Sr(r){let t=0;for(let e=1;e<r.length;e++)t+=Vo(r[e-1],r[e]);return t}function Oc(r,t){if(r.length<2)return null;let e=Math.max(0,t);for(let n=1;n<r.length;n++){let[i,o]=[r[n-1],r[n]],s=Vo(i,o);if(!(s<1e-6)){if(e<=s||n===r.length-1){let a=Math.min(1,e/s),l=[(o[0]-i[0])/s,(o[1]-i[1])/s,(o[2]-i[2])/s];return{p:[i[0]+(o[0]-i[0])*a,i[1]+(o[1]-i[1])*a,i[2]+(o[2]-i[2])*a],dir:l,seg:n-1}}e-=s}}return null}function Un(r,t){let e=null,n=0;for(let i=1;i<r.length;i++){let[o,s]=[r[i-1],r[i]],a=[s[0]-o[0],s[1]-o[1],s[2]-o[2]],l=a[0]*a[0]+a[1]*a[1]+a[2]*a[2],c=l>0?Math.max(0,Math.min(1,((t[0]-o[0])*a[0]+(t[1]-o[1])*a[1]+(t[2]-o[2])*a[2])/l)):0,d=[o[0]+a[0]*c,o[1]+a[1]*c,o[2]+a[2]*c],p=Vo(d,t);(!e||p<e.d)&&(e={at:n+Math.sqrt(l)*c,d:p,seg:i-1,p:d}),n+=Math.sqrt(l)}return e}function ge(r,t,e,n){let[i,o]=me(r,t,n);return[i,e,o]}function Hc(r,t,e,n){let i=me(r,0,t),o=me(e,0,n),s=r.u[0]*-e.u[1]-r.u[1]*-e.u[0];if(Math.abs(s)<1e-6)return null;let a=o[0]-i[0],l=o[1]-i[1],c=(a*-e.u[1]-l*-e.u[0])/s;return[i[0]+r.u[0]*c,i[1]+r.u[1]*c]}var Lc=["top6","side6","four"];function Qe(r){return r==="pool_pump"?["suction","pressure"]:r==="pool_filter"?["pump","return","waste"]:r==="pool_heat_pump"?["in","out"]:[]}function Gn(r){return r==="wall"||r==="floor"?["inside","outside"]:["in","out1","out2"]}function dt(r){let[t="",e="",n]=r.split(":");return{kind:t,id:e,port:n||null}}function _e(r){let{kind:t,id:e}=dt(r);return t&&e?`${t}:${e}`:r}function om(r,t){let{w:e,d:n,h:i}=r;if(r.type==="pool_pump")return t==="suction"?[e*.5,i*.55,0]:t==="pressure"?[e*.05,i*.9,0]:null;if(r.type==="pool_filter"){let o=Math.min(e,n)/2;if(r.variant==="side6"){let l=o+.08;return t==="pump"?[l,i*.6,0]:t==="return"?[l+.06,i*.48,0]:t==="waste"?[l,i*.36,0]:null}let s=i*.89,a=o*.45+.04;return t==="pump"?[-a,s,0]:t==="return"?[a,s,0]:t==="waste"?[0,s,-a]:null}if(r.type==="pool_heat_pump"){let o=r.variant==="left"||r.variant==="back"?r.variant:"right";if(t!=="in"&&t!=="out")return null;let s=t==="in"?i*.25:i*.45;return o==="back"?[t==="in"?-e*.15:e*.15,s,-n/2-.04]:[(o==="left"?-1:1)*(e/2+.04),s,-n*.2]}return null}function Dc(r,t){let e=om(r,t);if(!e)return null;let n=r.rotation*Math.PI/180,[i,o]=[Math.cos(n),Math.sin(n)];return{x:r.x+e[0]*i-e[2]*o,y:e[1],z:r.z+e[0]*o+e[2]*i}}function Je(r,t){if(t==="outside"){if(r.kind==="floor")return{x:r.x,y:r.y-.3,z:r.z};if(r.kind==="wall"){let e=(r.depth??.3)+.05;return{x:r.x-(r.nx??0)*e,y:r.y,z:r.z-(r.nz??0)*e}}}return{x:r.x,y:r.y,z:r.z}}function Cc(r){return r==="pressure"||r==="return"||r==="waste"||r==="out"?"source":r==="suction"||r==="pump"||r==="in"?"sink":null}function Pr(r){return r==="skimmer"||r==="drain"?"source":"sink"}function No(r,t){let e=r[0]??t,n=1/0;for(let i=0;i<r.length;i++){let o=r[i],s=r[(i+1)%r.length],a=s[0]-o[0],l=s[1]-o[1],c=a*a+l*l,d=c>0?Math.max(0,Math.min(1,((t[0]-o[0])*a+(t[1]-o[1])*l)/c)):0,p=[o[0]+a*d,o[1]+l*d],u=Math.hypot(p[0]-t[0],p[1]-t[1]);u<n&&([e,n]=[p,u])}return e}function pt(r,t,e){let n=e.pool??{},i=Hs(t,e);return o=>{let{kind:s,id:a,port:l}=dt(o);if(s==="port"){let c=n.ports?.find(p=>p.id===a);if(!c)return null;let d=c.kind==="skimmer"?i-(c.depth??0):c.kind==="drain"?Dl(t,e)+.03:c.kind==="inlet"?i-(c.depth??.3):.02;return{x:c.x,z:c.z,y:d}}if(s==="joint"){let c=n.joints?.find(d=>d.id===a);return c?Je(c,l):null}if(s!=="dev")return null;for(let c of r.floors){let d=c.furniture.find(f=>f.id===a);if(!d||!Rt.includes(d.type))continue;let p=l?Dc(d,l):null,u=c.elevation-t.elevation;if(p)return{...p,y:p.y+Vt(c,d)+u};let h=d.type==="pool_filter"?d.h*.88:d.type==="pool_dosing"?.95:d.type==="pool_valve"?Kl:d.type==="pool_pump"?.2:.3;return{x:d.x,z:d.z,y:h+Vt(c,d)+u}}return null}}function te(r,t){if(r.heights)return r;let e=r.height??Mr,n=t(r.from),i=t(r.to),o=[...n?[[n.x,n.z]]:[],...r.points,...i?[[i.x,i.z]]:[]];return{...r,points:o,heights:o.map(()=>e)}}var $t=r=>Math.round(r*1e3)/1e3;function Bo(r,t,e,n,i){let o=te(r,t),s=se(o,t),a=Un(s,e);if(!a)return null;let l={id:n,x:$t(a.p[0]),z:$t(a.p[2]),y:$t(a.p[1])},c=Pi(o,t),d=Math.max(0,Math.min(o.points.length,a.seg+1-c)),p=o.heights??[],u=o.fittings??[],h={...o,to:`joint:${n}:in`,points:o.points.slice(0,d),heights:p.slice(0,d),fittings:u.filter(_=>_.at<=a.at)},f={...o,id:i,from:`joint:${n}:out1`,points:o.points.slice(d),heights:p.slice(d),fittings:u.filter(_=>_.at>a.at).map(_=>({..._,at:$t(_.at-a.at)}))};return{joint:l,first:h,second:f}}function Pi(r,t){return r.from&&t(r.from)?1:0}var sm=1.6;function Vc(r,t,e){let n=[],i=o=>{let s=_t(r,[o[0],o[2]]);return s.d>-.35&&s.d<sm&&s.s>-.3&&s.s<r.length+.3?s:null};for(let o of t){let s=te(o,e),a=se(s,e);if(a.length<2)continue;let l={id:o.id,pieces:[],points:[],fittings:[],ends:[]};for(let p=1;p<a.length;p++){let u=i(a[p-1]),h=i(a[p]);u&&h&&l.pieces.push({k:p-1,s0:u.s,y0:a[p-1][1],d0:u.d,s1:h.s,y1:a[p][1],d1:h.d})}if(!l.pieces.length)continue;let c=Pi(s,e);s.points.forEach((p,u)=>{let h=a[u+c],f=h&&i(h);f&&l.points.push({i:u,s:f.s,y:h[1]})});let d=Sr(a);for(let p of o.fittings??[]){let u=Math.min(d,p.at),h=Oc(a,u)?.p,f=h&&i(h);h&&f&&l.fittings.push({id:p.id,kind:p.kind,open:p.open!==!1,s:f.s,y:h[1]})}for(let[p,u]of[["from",a[0]],["to",a[a.length-1]]]){let h=(p==="from"?!o.from:!o.to)?i(u):null;h&&l.ends.push({end:p,s:h.s,y:u[1]})}n.push(l)}return n}var Nc=-.3;function qn(r,t,e,n,i){let o=[],s=[],a=v=>t(v),l=[],c=r.from,d=[];for(let v of r.vias){if(v.kind!=="hole"){d.push(v.kind);continue}let g=e.find(I=>I.id===v.joint),w=a(c);if(!g||!w)continue;let y=a(`joint:${g.id}:inside`),x=a(`joint:${g.id}:outside`),M=v.dir?v.dir==="out":Math.hypot(w.x-y.x,w.z-y.z)<=Math.hypot(w.x-x.x,w.z-x.z);l.push({a:c,b:`joint:${g.id}:${M?"inside":"outside"}`,fits:d}),d=[],c=`joint:${g.id}:${M?"outside":"inside"}`}let p=r.to;if(p.length>1){let v=a(c),g=p.map(a).filter(w=>!!w);if(v&&g.length===p.length){let w=g.reduce((A,H)=>A+H.x,0)/g.length,y=g.reduce((A,H)=>A+H.z,0)/g.length,x=Math.hypot(v.x-w,v.z-y)||1,M=Math.min(1,x/2)/x,I=v.y<0||g.some(A=>A.y<0),$={id:i("joint"),kind:"tee",x:$t(w+(v.x-w)*M),z:$t(y+(v.z-y)*M),y:I?Nc:$t(v.y)};s.push($),l.push({a:c,b:`joint:${$.id}:in`,fits:d}),d=[],p.forEach((A,H)=>l.push({a:`joint:${$.id}:out${H+1}`,b:A,fits:[]})),p=[]}}p.length&&l.push({a:c,b:p[0],fits:d});let u=v=>{let{kind:g,id:w,port:y}=dt(v),x=g==="joint"?s.find(M=>M.id===w):void 0;return x?Je(x,y):a(v)},h=v=>n(v)==="source",f=v=>n(v)==="sink",_=r.to.some(h)&&!h(r.from)||f(r.from)&&!r.to.some(f);for(let v of l){let g=u(v.a),w=u(v.b);if(!g||!w)continue;let y=rm(g,w,Wc(v.a,e),Wc(v.b,e)),x={id:i("pipe"),from:v.a,to:v.b,floor_id:r.floorId,points:y.map(I=>[I[0],I[2]]),heights:y.map(I=>I[1])},M=Sr(se(x,u));x.fittings=v.fits.map((I,$)=>({id:i("fit"),kind:I,at:$t(Math.min(M/2,.4+$*.25)),...I==="valve"?{open:!0}:{}})),_&&(x={...x,from:x.to,to:x.from,points:[...x.points].reverse(),heights:[...x.heights??[]].reverse(),fittings:x.fittings?.map(I=>({...I,at:$t(Math.max(0,M-I.at))}))}),o.push(x)}return{pipes:o,joints:s}}function Wc(r,t){let{kind:e,id:n,port:i}=dt(r),o=e==="joint"&&i==="outside"?t.find(s=>s.id===n):void 0;return o?.kind==="wall"?[-(o.nx??0),-(o.nz??0)]:null}function rm(r,t,e=null,n=null){let i=r.y<0||t.y<0?Nc:$t(Math.max(r.y,t.y)),o=[],[s,a]=[r.x,r.z];e&&([s,a]=[$t(s+e[0]*.5),$t(a+e[1]*.5)],o.push([s,$t(r.y),a]));let[l,c]=[t.x,t.z],d=[];return n&&([l,c]=[$t(l+n[0]*.5),$t(c+n[1]*.5)],d.push([l,$t(t.y),c])),o.push([$t(s),i,$t(a)]),Math.abs(l-s)>.01&&o.push([$t(l),i,$t(a)]),Math.abs(c-a)>.01&&o.push([$t(l),i,$t(c)]),o.push(...d),o.filter((p,u)=>u===0||Math.hypot(p[0]-o[u-1][0],p[1]-o[u-1][1],p[2]-o[u-1][2])>.001)}function Bc(r,t,e){let n=o=>{let{kind:s,id:a,port:l}=dt(o),c=s==="joint"&&(l==="inside"||l==="outside")?t.find(d=>d.id===a):void 0;return c&&(c.kind==="wall"||c.kind==="floor")?{id:a,port:l}:null},i=[];for(let o of r.filter(s=>s.from===e||s.to===e)){let s={start:e,other:"",pipes:[],holes:[],fittings:[]},a=o,l=e,c=new Set;for(;a&&!c.has(a.id);){c.add(a.id),s.pipes.push(a.id),s.fittings.push(...(a.fittings??[]).map(h=>h.kind));let d=a.from===l?a.to:a.from,p=d?n(d):null;if(!p){s.other=d;break}s.holes.push({joint:p.id,dir:p.port==="inside"?"out":"in"}),l=`joint:${p.id}:${p.port==="inside"?"outside":"inside"}`;let u=a;a=r.find(h=>h!==u&&(h.from===l||h.to===l)),a||(s.other=l)}i.push(s)}return i}function am(r,t,e){let n=e[0]-t[0],i=e[1]-t[1],o=n*n+i*i,s=o?Math.max(0,Math.min(1,((r[0]-t[0])*n+(r[1]-t[1])*i)/o)):0;return Math.hypot(r[0]-t[0]-n*s,r[1]-t[1]-i*s)}function jc(r,t,e=.03){return r.every(n=>B(n,t)||t.some((i,o)=>am(n,i,t[(o+1)%t.length])<=e))}var Kc=r=>Math.round(r*1e3)/1e3;function Uc(r,t,e){let n=r.width*t,[i,o]=e([r.x+r.width/2,r.z+n/2]);return{...r,x:Kc(i-r.width/2),z:Kc(o-n/2),rotation:((r.rotation??0)+90)%360}}function Gc(r,t){return t&&r.states[t]?t:Object.keys(r.states).filter(e=>e.startsWith("weather.")).sort()[0]??null}function qc(r,t){let e=r.states[t];if(!e)return!1;let n=String(e.attributes.device_class??"");return t.startsWith("binary_sensor.")?n==="moisture"||/(rain|regen|pluie|lluvia|pioggia)/.test(t):t.startsWith("sensor.")?n==="precipitation_intensity"||/\/h$/.test(String(e.attributes.unit_of_measurement??"")):!1}function Yc(r){if(!r)return!1;let t=r.entity_id.split(".")[0];return t==="binary_sensor"||t==="input_boolean"?!0:t!=="sensor"?!1:r.attributes.unit_of_measurement==="V"?!0:r.attributes.unit_of_measurement===void 0&&r.attributes.device_class!=="timestamp"&&!Number.isFinite(Number(r.state))}var Qc={mode:"open-source",license:"MIT",features:[{id:"camera_cockpit",enabled:!0},{id:"weather",enabled:!0},{id:"screens",enabled:!0},{id:"energy_pro",enabled:!0},{id:"sound",enabled:!0},{id:"auto_pro",enabled:!0},{id:"time_travel",enabled:!0},{id:"pool",enabled:!0},{id:"household",enabled:!0},{id:"frames",enabled:!0},{id:"fridge_smart",enabled:!0},{id:"fun_pets",enabled:!0},{id:"fun_halloween",enabled:!0},{id:"fun_winter",enabled:!0},{id:"room_bar",enabled:!0},{id:"diagnostics",enabled:!0},{id:"locate",enabled:!0}]};var Jc=Qc,dm=Jc.features.filter(r=>r.enabled).map(r=>r.id),Xc=["camera_cockpit","weather","screens","energy_pro","sound","auto_pro","time_travel","pool","household","frames"],Ei=["fun_pets","fun_halloween","fun_winter"];function kt(r,t){return dm.includes(r)}function Er(r){return Jc.features.some(t=>t.id===r)}var cm={fit:"Fits your home",finish_title:"Finish",finish_hint:"Own colours for wood, fabric and fronts \u2013 shown in the homely styles.",finish_wood:"Wood",finish_fabric:"Fabric",finish_front:"Fronts",finish_body:"Carcass",finish_own:"Standard",finish_all:"For all the same in the plan",live_title:"Live parts",live_hint:"These parts move with Home Assistant: doors and flaps open, drawers slide out, levels rise, status lights show green, off or red. Pick the fitting entity for each.",live_own:"Without a choice it takes the item's entity.",lib_live:"Live",lib_live_hint:"\u2728 = moves with Home Assistant: doors, drawers, levels, status lights, fans"};function re(r,t){return cm[t]}var Ir=["wood","fabric","front","body"],Ar={wood:[{id:"oak_light",hex:"#c9a375"},{id:"oak",hex:"#a67a52"},{id:"walnut",hex:"#6b4a32"},{id:"white",hex:"#ece8e1"},{id:"grey",hex:"#8c8f94"},{id:"black",hex:"#2e2e31"}],fabric:[{id:"grey",hex:"#8e97a5"},{id:"anthracite",hex:"#4a4f58"},{id:"beige",hex:"#cbb89a"},{id:"blue",hex:"#4a6a9a"},{id:"green",hex:"#5d7d5a"},{id:"rust",hex:"#a5583a"},{id:"mustard",hex:"#c9a03a"},{id:"rose",hex:"#c99aa0"}],front:[{id:"white",hex:"#edebe7"},{id:"cream",hex:"#e9dfc8"},{id:"grey",hex:"#9ea3a8"},{id:"sage",hex:"#9fae96"},{id:"blue",hex:"#5d7590"},{id:"black",hex:"#34363a"}],body:[{id:"white",hex:"#edebe7"},{id:"cream",hex:"#e9dfc8"},{id:"grey",hex:"#9ea3a8"},{id:"oak_light",hex:"#c9a375"},{id:"walnut",hex:"#6b4a32"},{id:"black",hex:"#34363a"}]},pm={sofa:["fabric","wood"],sofa_l:["fabric","wood"],sofa_u:["fabric","wood"],armchair:["fabric","wood"],bed:["fabric","wood","front"],bunk_bed:["wood","front"],chair:["fabric","wood"],bench:["fabric","wood"],corner_bench:["fabric","wood"],stool:["fabric","wood"],bar_stool:["fabric"],office_chair:["fabric"],rug:["fabric"],table:["wood"],table_round:["wood"],coffee_table:["wood"],desk:["wood"],shelf:["wood"],sideboard:["wood"],dresser:["wood"],coat_rack:["wood"],kitchen:["wood"],island:["wood"],worktop:["wood"],stairs:["wood"],stairs_u:["wood"]};function Zc(r,t){if(!t)return[...pm[r]??[]];let e=new Set;for(let o of t.parts)t.light&&o.glow||(e.add(o.color),o.top&&e.add(o.top),o.finish&&e.add(`finish:${o.finish}`));let n=[];(e.has("wood")||e.has("finish:wood"))&&n.push("wood"),(e.has("fabric")||e.has("cushion")||e.has("finish:fabric"))&&n.push("fabric");let i=e.has("front")||e.has("finish:front");return(i||e.has("white"))&&n.push("front"),(i&&e.has("white")||e.has("finish:body"))&&n.push("body"),n}function Rr(r,t){let e=r.finish?.[t];return typeof e=="string"&&/^#[0-9a-f]{6}$/i.test(e)?e:null}function jo(r){return!!r?.parts.some(t=>t.bind)}var Tr;function tp(){let r=new URL("./homeplan3d-locate.js?v=5ce3ad503302",new URL(import.meta.url)).href;return Tr??=import(r).catch(t=>{throw Tr=void 0,t}),Tr}function np(r){let t=lt(r);if(!t)return!1;if(hm.test([t.id,...t.tags??[],...Object.values(t.name??{})].join(" ")))return!t.light||/plant/i.test(t.id);if(t.light)return!1;let e=t.parts.filter(n=>n.color==="plant").length;return e>0&&e+t.parts.filter(n=>n.color==="pot").length>=t.parts.length/2}var hm=/plant|palm|monstera|ficus|\bfig\b|fig_|bonsai|cactus|yucca|orchid|bamboo|snake_|lily|rubber|olive|\bherb|\bfern\b|\bivy\b|flower|tulip/i,Fr=["bin120","bin240","bin1100","multi","bag","caddy","underground"],ip=["rest","bio","paper","plastic","glass","garden","recycling","other"],zr=["wall","pole","pillar","parcel","bank"],op={bin120:[.48,.55,.93],bin240:[.58,.73,1.07],bin1100:[1.37,1.07,1.45],multi:[.6,.75,1.07],bag:[.42,.32,.62],caddy:[.3,.26,.32],underground:[1,1,1.15]},sp={wall:[.38,.14,.34],pole:[.24,.5,1.15],pillar:[.42,.36,1.3],parcel:[.6,.55,1.1],bank:[.95,.3,.7]};function rp(r){return Fr.includes(r.variant??"")?r.variant:"bin240"}function ap(r){return zr.includes(r.variant??"")?r.variant:"wall"}var Mt=["#3a3f47","#3a3f47"],kn=["#23262b","#23262b"],be=["#5a3b25","#5a3b25"],mt=["#1f4fa8","#1f4fa8"],Xe=["#e3b616","#e3b616"],nt=["#2f7d3b","#2f7d3b"],ep={default:{rest:Mt,bio:be,paper:mt,plastic:Xe,glass:nt,garden:nt,recycling:Xe,other:Mt},DE:{rest:kn,bio:be,paper:mt,plastic:Xe,glass:nt,garden:nt,recycling:Xe},AT:{rest:Mt,bio:be,paper:[Mt[0],"#c0262d"],plastic:Xe,glass:nt,garden:nt},CH:{rest:["#d8d8d8","#d8d8d8"],bio:nt,paper:mt,plastic:Mt,glass:nt,garden:nt},NL:{rest:Mt,bio:nt,paper:mt,plastic:["#3a3f47","#e57a1f"],glass:nt,garden:nt},BE:{rest:Mt,bio:nt,paper:mt,plastic:mt,glass:nt,garden:nt},GB:{rest:kn,bio:["#3a3f47","#5a3b25"],paper:mt,plastic:mt,glass:kn,garden:be,recycling:mt},US:{rest:kn,bio:nt,paper:mt,plastic:mt,glass:mt,garden:nt,recycling:mt},CA:{rest:kn,bio:nt,paper:mt,plastic:mt,glass:mt,garden:nt,recycling:mt},AU:{rest:["#2f7d3b","#c0262d"],bio:["#2f7d3b","#55b043"],paper:["#2f7d3b","#e3b616"],plastic:["#2f7d3b","#e3b616"],recycling:["#2f7d3b","#e3b616"],glass:["#2f7d3b","#7a3e9d"],garden:["#2f7d3b","#55b043"]},FR:{rest:Mt,bio:be,paper:[Mt[0],"#e3b616"],plastic:[Mt[0],"#e3b616"],recycling:[Mt[0],"#e3b616"],glass:nt,garden:nt},IT:{rest:Mt,bio:be,paper:mt,plastic:Xe,glass:nt,garden:nt},ES:{rest:Mt,bio:be,paper:mt,plastic:Xe,glass:nt,garden:nt},PT:{rest:Mt,bio:be,paper:mt,plastic:Xe,glass:nt,garden:nt},DK:{rest:kn,bio:nt,paper:mt,plastic:Mt,glass:nt,garden:nt},SE:{rest:kn,bio:be,paper:mt,plastic:Mt,glass:nt,garden:nt},NO:{rest:Mt,bio:be,paper:mt,plastic:Mt,glass:nt,garden:nt},FI:{rest:Mt,bio:be,paper:mt,plastic:Mt,glass:nt,garden:nt}},lp="DE";function dp(){return lp}function Or(r,t){return ep[t]?.[r]??ep.default[r]??Mt}function cp(r,t=lp){let e=Or(r.bin_kind??"rest",t),n=r.bin_color||e[0];return[n,r.bin_lid||(r.bin_color?n:e[1])]}function pp(r){if(r==="washer"||r==="dryer"||r==="dishwasher")return r;let t=lt(r)?.id;return t?/dishwasher/.test(t)?"dishwasher":/dryer/.test(t)?"dryer":/washer|washing/.test(t)?"washer":/oven|cooker/.test(t)?"oven":null:null}var um={light:"M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.4 1.1 2.2v.5h5V16c0-.8.4-1.6 1.1-2.2A6 6 0 0 0 12 3z",switch:"M7 4h10a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3zM12 8v8",fan:"M12 12c0-4 1-8 4-8s2 5-4 8zm0 0c4 0 8 1 8 4s-5 2-8-4zm0 0c0 4-1 8-4 8s-2-5 4-8zm0 0c-4 0-8-1-8-4s5-2 8 4z",cover:"M4 4h16v3H4zM5 7v13M19 7v13M7 10h10M7 13h10M7 16h10",climate:"M12 14.5V5a2 2 0 1 0-4 0v9.5a4 4 0 1 0 4 0zM10 11v6M16 6h4M16 10h3",media:"M4 6h16v10H4zM9 20h6M12 16v4M10.5 8.8v4.4l3.8-2.2z",lock:"M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3M12 14.5v2",sensor:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2",binary:"M5 21V4h11v17M16 21H4M8 21V7h5v14M12.5 13.5h.01",camera:"M4 7h11v10H4zM15 10.5l5-3v9l-5-3",scene:"M5 19l9-9M14 4l.8 2.2L17 7l-2.2.8L14 10l-.8-2.2L11 7l2.2-.8zM19 11l.5 1.5L21 13l-1.5.5L19 15l-.5-1.5L17 13l1.5-.5z",script:"M8 4h9a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-2h9M8 4a2 2 0 0 0-2 2v10M9 9h6M9 12h4"};function Ii(r){return um[r]}function hp(r,t){let e=`${t} ${String(r.states[t]?.attributes.friendly_name??"")}`.toLowerCase().replace(/[_.-]/g," ");return/person|people|human|pedestrian/.test(e)?"person":/\bcar\b|vehicle|truck|bus|motorcycle|bicycle/.test(e)?"car":/\bdog\b|\bcat\b|\bpet\b|animal|bird/.test(e)?"pet":"motion"}var up=new Map;function fp(r){up=new Map(r?.floors.flatMap(t=>t.placements.filter(e=>Array.isArray(e.detect_sensors)).map(e=>[e.entity_id,e.detect_sensors]))??[])}function mp(r,t){return up.get(t)??Hr(r,t)}function Hr(r,t){let e=r.entities?.[t]?.device_id;return e?Object.values(r.entities??{}).filter(n=>n.device_id===e&&n.entity_id.startsWith("binary_sensor.")).map(n=>n.entity_id).filter(n=>["motion","occupancy","presence"].includes(String(r.states[n]?.attributes.device_class))):[]}function gp(r){let t=(r??"").trim();return!t||/["'()\\\s]/.test(t)?null:/^(https?:\/\/|\/)/i.test(t)||/^data:image\//i.test(t)?t:null}function _p(){try{return localStorage.getItem("homeplan3d.voice")==="1"}catch{return!1}}function bp(r){try{r?localStorage.setItem("homeplan3d.voice","1"):localStorage.removeItem("homeplan3d.voice")}catch{}}function vp(){try{return localStorage.getItem("homeplan3d.screen")??""}catch{return""}}function wp(r){try{r.trim()?localStorage.setItem("homeplan3d.screen",r.trim()):localStorage.removeItem("homeplan3d.screen")}catch{}}function yp(){try{return localStorage.getItem("homeplan3d.voicePipeline")}catch{return null}}function $p(r){try{r?localStorage.setItem("homeplan3d.voicePipeline",r):localStorage.removeItem("homeplan3d.voicePipeline")}catch{}}function xp(){try{return localStorage.getItem("homeplan3d.voiceArea")}catch{return null}}function kp(r){try{r?localStorage.setItem("homeplan3d.voiceArea",r):localStorage.removeItem("homeplan3d.voiceArea")}catch{}}var Mp=30,Dr=10,Sp=600;var e0=3*6e4;var Lr="homeplan3d.director";function Pp(){try{return localStorage.getItem(Lr)==="1"}catch{return!1}}function Ep(r){try{r?localStorage.setItem(Lr,"1"):localStorage.removeItem(Lr)}catch{}}var fm=/(doorbell|klingel|visitor|besucher|\bding\b|deurbel|sonnette|campanello)/;function Ip(r,t){return t?r.states[t]?[t]:[]:Object.keys(r.states).filter(e=>{let n=r.states[e];if(e.startsWith("event."))return n.attributes.device_class==="doorbell";if(!e.startsWith("binary_sensor."))return!1;let i=`${e} ${String(n.attributes.friendly_name??"")}`.toLowerCase().replace(/[_.-]/g," ");return fm.test(i)}).sort()}function Ap(r,t,e,n){if(n)return n;let i=r.entities??{},o=i[t]?.device_id,s=e.filter(d=>d.startsWith("camera.")),a=o?s.find(d=>i[d]?.device_id===o):void 0;if(a)return a;let l=d=>ue(r,d),c=l(t);return c&&s.find(d=>l(d)===c)||null}var ee=Math.PI/180;function ae(r){let t=r.rotation??0;if(!t||r.points&&r.points.length>=3)return null;let e=t*ee;return{p:r.pivot??[(r.x0+r.x1)/2,(r.z0+r.z1)/2],c:Math.cos(e),s:Math.sin(e)}}function Ut(r,t,e=!1){if(!r)return t;let n=t[0]-r.p[0],i=t[1]-r.p[1],o=e?-r.s:r.s;return[r.p[0]+n*r.c-i*o,r.p[1]+n*o+i*r.c]}function Gt(r){let t=Math.min(r.x0,r.x1),e=Math.max(r.x0,r.x1),n=Math.min(r.z0,r.z1),i=Math.max(r.z0,r.z1),o=ae(r),s=r.axis==="x"?(l,c)=>[l,r.flip?i-c:n+c]:(l,c)=>[r.flip?e-c:t+c,l],a=o?(l,c)=>Ut(o,s(l,c)):s;return r.axis==="x"?{u0:t,u1:e,w:i-n,at:a}:{u0:n,u1:i,w:e-t,at:a}}function mm(r,t,e,n=1e-6){let[i,o]=Dp(r,t,e),s=Gt({...r,rotation:0});return i>=s.u0-n&&i<=s.u1+n&&o>=-n&&o<=s.w+n}function Pe(r){let t=Gt(r).w,e=r.eave_a,n=r.eave_b,i=Math.tan(Math.min(80,Math.max(0,r.pitch_a))*ee),o=Math.tan(Math.min(80,Math.max(0,r.pitch_b))*ee);if(r.shape==="flat"||r.shape==="parapet")return{vr:t/2,rh:e,y:()=>e};if(r.shape==="pent")return{vr:t,rh:e+t*i,y:l=>e+l*i};if(r.shape==="mansard"){let l=Lp(t,e,n,i,o,Hp(r));return{vr:l.vr,rh:l.rh,y:l.y}}let s=i+o>1e-6?Math.min(t,Math.max(0,(n-e+t*o)/(i+o))):t/2,a=e+s*i;return{vr:s,rh:a,y:l=>l<=s?e+l*i:n+(t-l)*o}}function Cr(r){let t=r.settings.roof;return t.type===void 0||t.type==="custom"?t.sections??[]:[]}var Tp=.14;function Fp(r,t){return!r.open&&Math.min(r.base,r.eave_a,r.eave_b)<t-.05}function zp(r,t){return Pe(r).rh-Tp>t+.01}function Op(r,t,e){let n=[];for(let i of Cr(r)){if(i.open||i.shape==="flat"||i.shape==="parapet"||i.shape==="mansard")continue;let o=Gt(i),s=Pe(i),a=t+e+Tp,l=[],c=Math.tan(Math.min(80,Math.max(0,i.pitch_a))*ee),d=Math.tan(Math.min(80,Math.max(0,i.pitch_b))*ee);c>1e-6&&l.push((a-i.eave_a)/c),i.shape==="gable"&&d>1e-6&&l.push(o.w-(a-i.eave_b)/d);for(let p of l)p<=.01||p>=o.w-.01||i.shape==="gable"&&Math.abs(s.y(p)-a)>1e-6||n.push([o.at(o.u0,p),o.at(o.u1,p)])}return n}function Wr(r,t){let e=r.length;if(e<3||Math.abs(t)<1e-9)return r.map(o=>[o[0],o[1]]);let n=Pt(r)>=0?1:-1,i=[];for(let o=0;o<e;o++){let s=r[(o+e-1)%e],a=r[o],l=r[(o+1)%e],c=Rp([a[0]-s[0],a[1]-s[1]]),d=Rp([l[0]-a[0],l[1]-a[1]]),p=[c[1]*n,-c[0]*n],u=[d[1]*n,-d[0]*n],h=p[0]+u[0],f=p[1]+u[1],_=Math.hypot(h,f);if(_<1e-6){i.push([a[0]+p[0]*t,a[1]+p[1]*t]);continue}let v=(h*p[0]+f*p[1])/_,g=Math.min(4,1/Math.max(.25,v));i.push([a[0]+h/_*t*g,a[1]+f/_*t*g])}return i}function Rp(r){let t=Math.hypot(r[0],r[1])||1;return[r[0]/t,r[1]/t]}function Ai(r,t){if(r.points&&r.points.length>=3)return Wr(r.points,t);let e=Math.min(r.x0,r.x1)-t,n=Math.max(r.x0,r.x1)+t,i=Math.min(r.z0,r.z1)-t,o=Math.max(r.z0,r.z1)+t,s=ae(r);return[[e,i],[n,i],[n,o],[e,o]].map(a=>Ut(s,a))}function Ko(r){let t=r.map(n=>n[0]),e=r.map(n=>n[1]);return{x0:Math.min(...t),z0:Math.min(...e),x1:Math.max(...t),z1:Math.max(...e)}}function Ri(r,t,e,n,i=!1){let o=i?r.map(h=>({...h,wall_heights:void 0,wall_slopes:void 0})):r,s=Ot(o,{exterior:e,interior:n},t).walls.filter(h=>h.exterior&&!h.free);if(!s.length)return null;let a=h=>`${Math.round(h[0]*1e3)}:${Math.round(h[1]*1e3)}`,l=new Map,c=s.map(h=>({a:h.a,b:h.b}));for(let h of c)for(let f of[h.a,h.b])l.set(a(f),[...l.get(a(f))??[],h]);let d=new Set,p=null;for(let h of c){if(d.has(h))continue;d.add(h);let f=[h.a,h.b],_=h.b;for(;;){let v=(l.get(a(_))??[]).find(g=>!d.has(g));if(!v||(d.add(v),_=a(v.a)===a(_)?v.b:v.a,a(_)===a(f[0])))break;f.push(_)}f.length>=3&&a(_)===a(f[0])&&(!p||Math.abs(Pt(f))>Math.abs(Pt(p)))&&(p=f)}if(!p)return null;let u=[];for(let h=0;h<p.length;h++){let f=p[(h+p.length-1)%p.length],_=p[h],v=p[(h+1)%p.length],g=(_[0]-f[0])*(v[1]-_[1])-(_[1]-f[1])*(v[0]-_[0]);Math.abs(g)>1e-6&&u.push(_)}return u.length>=3?Wr(u,e):null}var gm=30,Uo=5,Vr=60;function Nr(r){let t=r.pitch_upper;return typeof t=="number"&&Number.isFinite(t)?Math.min(Vr,Math.max(Uo,t)):gm}function Hp(r){return Math.tan(Nr(r)*ee)}function Lp(r,t,e,n,i,o){let s=Math.min(r*.3,n>1e-6?2.4/n:r*.3),a=Math.min(r*.3,i>1e-6?2.4/i:r*.3),l=t+s*n,c=e+a*i,d=Math.min(r-a,Math.max(s,(c-l+o*(r-a+s))/(2*o))),p=l+(d-s)*o;return{vla:s,vlb:a,yla:l,ylb:c,vr:d,rh:p,y:h=>h<=s?t+h*n:h<=d?l+(h-s)*o:h<=r-a?c+(r-a-h)*o:e+(r-h)*i}}function Br(r,t){let e=Gt(r),n=Pe(r),i=e.w,o=Math.max(0,t.a),s=Math.max(0,t.b),a=e.u0-Math.max(0,t.u0),l=e.u1+Math.max(0,t.u1),c=(L,U)=>[L,U,n.y(U)],d=c(a,-o),p=c(l,-o),u=c(l,i+s),h=c(a,i+s),f=Math.tan(Math.min(80,Math.max(0,r.pitch_a))*ee),_=Math.tan(Math.min(80,Math.max(0,r.pitch_b))*ee);if(r.shape==="pent"){let L=[d,p,u,h],U=[[0,n.y(0)],[i,n.y(i)]];return{faces:[L],rim:L,ridges:[[u,h]],gable:U,gables:[U,U]}}if(r.shape==="pyramid"){let L=[(e.u0+e.u1)/2,n.vr,n.rh];return{faces:[[d,p,L],[p,u,L],[u,h,L],[h,d,L]],rim:[d,p,u,h],ridges:[[d,L],[h,L],[p,L],[u,L]],gable:null,gables:[null,null]}}if(r.shape==="mansard"){let L=Lp(i,r.eave_a,r.eave_b,f,_,Hp(r)),U=[[0,n.y(0)],[L.vla,L.yla],[L.vr,L.rh],[i-L.vlb,L.ylb],[i,n.y(i)]],G=[a,L.vla,L.yla],j=[l,L.vla,L.yla],Y=[a,i-L.vlb,L.ylb],X=[l,i-L.vlb,L.ylb],K=[a,L.vr,L.rh],st=[l,L.vr,L.rh];return{faces:[[d,p,j,G],[G,j,st,K],[K,st,X,Y],[Y,X,u,h]],rim:[d,p,j,st,X,u,h,Y,K,G],ridges:[[K,st],[G,j],[Y,X]],gable:U,gables:[U,U]}}let[v,g]=jr(r)??["gable","gable"],w=Kr(r,[v,g]),y=v==="gable"?[a,n.vr,n.rh]:[e.u0+w.d0,n.vr,n.rh],x=g==="gable"?[l,n.vr,n.rh]:[e.u1-w.d1,n.vr,n.rh],M=[a,w.vah,w.yh],I=[a,w.vbh,w.yh],$=[l,w.vah,w.yh],A=[l,w.vbh,w.yh],H=v==="halfhip",E=g==="halfhip",D=[[d,p,...E?[$]:[],x,y,...H?[M]:[]],[y,x,...E?[A]:[],u,h,...H?[I]:[]]];v==="hip"&&D.push([h,d,y]),H&&D.push([I,M,y]),g==="hip"&&D.push([p,u,x]),E&&D.push([$,A,x]);let S=[d,p,...g==="gable"?[x]:E?[$,A]:[],u,h,...v==="gable"?[y]:H?[I,M]:[]],R=[[y,x]];v==="hip"&&R.push([d,y],[h,y]),H&&R.push([M,y],[I,y]),g==="hip"&&R.push([p,x],[u,x]),E&&R.push([$,x],[A,x]);let C=[[0,n.y(0)],[n.vr,n.rh],[i,n.y(i)]],T=[[0,n.y(0)],[w.vah,w.yh],[w.vbh,w.yh],[i,n.y(i)]],O=L=>L==="gable"?C:L==="halfhip"?T:null,W=[O(v),O(g)];return{faces:D,rim:S,ridges:R,gable:W[0]??W[1],gables:W}}function jr(r){if(r.shape!=="gable"&&r.shape!=="hip"&&r.shape!=="halfhip")return null;let t=r.shape,e=n=>n==="gable"||n==="hip"||n==="halfhip"?n:t;return[e(r.end_u0),e(r.end_u1)]}function Kr(r,t){let e=Gt(r),n=Pe(r),i=e.w,o=Math.tan(Math.min(80,Math.max(0,r.pitch_a))*ee),s=Math.tan(Math.min(80,Math.max(0,r.pitch_b))*ee),a=e.u1-e.u0,l=t[0]!=="gable"&&t[1]!=="gable"?a/2:a,c=Math.min(n.y(0),n.y(i)),d=c+(n.rh-c)*.55,p=o>1e-6?Math.min(n.vr,(d-r.eave_a)/o):n.vr,u=s>1e-6?Math.max(n.vr,i-(d-r.eave_b)/s):n.vr,h=Math.min(l,Math.min(n.vr,i-n.vr)||i/2),f=Math.min(l-.1,(n.rh-d)/Math.max(.2,o)),_=v=>v==="hip"?h:v==="halfhip"?f:0;return{d0:_(t[0]),d1:_(t[1]),yh:d,vah:p,vbh:u}}function _m(r,t,e){let n=null;for(let i of r.faces){if(!B([t,e],i.map(w=>[w[0],w[1]])))continue;let[o,s]=i,a=i.slice(2).find(w=>Math.abs((s[0]-o[0])*(w[1]-o[1])-(s[1]-o[1])*(w[0]-o[0]))>1e-9);if(!a)continue;let l=s[0]-o[0],c=s[2]-o[2],d=s[1]-o[1],p=a[0]-o[0],u=a[2]-o[2],h=a[1]-o[1],f=c*h-d*u,_=d*p-l*h,v=l*u-c*p;if(Math.abs(_)<1e-9)continue;let g=o[2]-(f*(t-o[0])+v*(e-o[1]))/_;n=n===null?g:Math.min(n,g)}return n}function Ur(r,t,e){let n=t*ee,i={p:e,c:Math.cos(n),s:Math.sin(n)};if(r.points&&r.points.length>=3)return{...r,points:r.points.map(d=>Ut(i,d)),...Ko(r.points.map(d=>Ut(i,d)))};let o=r.pivot??[(r.x0+r.x1)/2,(r.z0+r.z1)/2],s=Ut(i,o),a=s[0]-o[0],l=s[1]-o[1],c=(((r.rotation??0)+t)%360+360)%360;return c>180&&(c-=360),{...r,x0:r.x0+a,x1:r.x1+a,z0:r.z0+l,z1:r.z1+l,pivot:s,rotation:Math.abs(c)<1e-9?0:c}}function Dp(r,t,e){let[n,i]=Ut(ae(r),[t,e],!0),o=Math.min(r.x0,r.x1),s=Math.max(r.x0,r.x1),a=Math.min(r.z0,r.z1),l=Math.max(r.z0,r.z1);return r.axis==="x"?[n,r.flip?l-i:i-a]:[i,r.flip?s-n:n-o]}function Gr(r,t){let[e,n]=Ut(ae(t),[(t.x0+t.x1)/2,(t.z0+t.z1)/2]),i=s=>Math.abs((s.x1-s.x0)*(s.z1-s.z0)),o=null;for(let s of r)s===t||s.dormer||s.open||s.shape==="flat"||s.shape==="parapet"||i(s)<i(t)*1.5||mm(s,e,n)&&(!o||i(s)<i(o))&&(o=s);return o}function Cp(r,t,e,n){let i=ae(r),o=Gt({...r,rotation:0}),s=Pe(r),a=2,l=Math.max(o.u0+.3,Math.min(o.u1-a-.3,(n??(o.u0+o.u1)/2)-a/2)),c=t==="a"?r.eave_a:r.eave_b,d=t==="a"?r.pitch_a:r.pitch_b,p=c+1.4,u=a/2*Math.tan(35*ee),h=p+u,f=Math.max(.8,Math.min(o.w/2-.2,(h-c)/Math.max(.15,Math.tan(Math.min(80,d)*ee)))),_=t==="a"?0:o.w-f,v=t==="a"?f:o.w,g=o.at(l,_),w=o.at(l+a,v);return{id:e,x0:Math.round(Math.min(g[0],w[0])*100)/100,z0:Math.round(Math.min(g[1],w[1])*100)/100,x1:Math.round(Math.max(g[0],w[0])*100)/100,z1:Math.round(Math.max(g[1],w[1])*100)/100,shape:"gable",axis:r.axis==="x"?"z":"x",eave_a:Math.round(p*100)/100,eave_b:Math.round(p*100)/100,pitch_a:35,pitch_b:35,base:Math.round(s.y(t==="a"?0:o.w)*100)/100,overhang:.15,dormer:!0,...i?{rotation:r.rotation,pivot:i.p}:{}}}function Wp(r,t){if(t.shape==="flat"||t.shape==="parapet")return t;let e=Gt(t),n=Pe(t).rh,i=Br(r,{u0:0,u1:0,a:0,b:0}),o=Pe(r),s=_=>{let[v,g]=e.at(_,e.w/2),[w,y]=Dp(r,v,g);return _m(i,w,y)??o.y(y)},a=s(e.u0)<=s(e.u1),l=a?e.u0:e.u1,c=a?e.u1:e.u0,d=a?1:-1,p=Math.abs(c-l),u=c;for(let _=.5;_<p;_+=.05)if(s(l+d*_)>=n-.02){u=l+d*_;break}if(Math.abs(u-c)<.05)return t;let h=ae(t),f={...t,...h?{pivot:h.p}:{}};return t.axis==="x"?c===e.u1?f.x1=u:f.x0=u:c===e.u1?f.z1=u:f.z0=u,f}function Go(r,t,e){let n=Gt(t),i=r.floors.flatMap(_=>_.rooms.filter(v=>v.points.length>=3&&_.elevation+_.height>t.base+.05)),o=r.settings.wall_exterior,s=i.map(_=>Wr(_.points,Math.max(o,...(_.wall_thickness??[]).map(v=>v??0))+.01)),a=.35,l=(_,v)=>{if(i.some(w=>B(_(a),w.points)))return!0;let g=_(-Math.min(.3,v/2));return s.some(w=>!B(g,w)&&[.05,.2,a].some(y=>B(_(y),w)))},c=[.15,.5,.85],d=c.map(_=>n.u0+(n.u1-n.u0)*_),p=c.map(_=>n.w*_),u=_=>_==="a"?d.some(v=>l(g=>n.at(v,-g),n.w)):_==="b"?d.some(v=>l(g=>n.at(v,n.w+g),n.w)):_==="u0"?p.some(v=>l(g=>n.at(n.u0-g,v),n.u1-n.u0)):p.some(v=>l(g=>n.at(n.u1+g,v),n.u1-n.u0)),h=t.overhang_sides??null,f=(_,v)=>{let g=h?.[_];return typeof g=="number"?Math.max(0,g):u(v)?0:e};return{a:f(0,"a"),b:f(1,"b"),u0:f(2,"u0"),u1:f(3,"u1")}}function Vp(r,t,e,n,i){let o=[];for(let a of[.2,.5,.8])for(let l of[.2,.5,.8])o.push([t+(n-t)*a,e+(i-e)*l]);let s=r.floors.filter(a=>a.rooms.some(l=>l.points.length>=3&&o.some(c=>B(c,l.points)))).map(a=>a.elevation+a.height);return s.length?Math.max(...s):null}function Np(r,t){let e=r.floors.filter(i=>i.rooms.length>0).sort((i,o)=>i.elevation-o.elevation),n=[...e].reverse().filter(i=>i.elevation<t.base-.05);if(t.x0!==void 0&&t.z0!==void 0&&t.x1!==void 0&&t.z1!==void 0){let i=Ai({x0:t.x0,z0:t.z0,x1:t.x1,z1:t.z1,points:t.points,rotation:t.rotation,pivot:t.pivot},0),o=i.reduce((p,u)=>p+u[0],0)/i.length,s=i.reduce((p,u)=>p+u[1],0)/i.length,a=[[o,s],...i.map(p=>[o+(p[0]-o)*.6,s+(p[1]-s)*.6])],l=p=>p.rooms.some(u=>u.points.length>=3&&a.some(h=>B(h,u.points))),c=e.find(p=>Math.abs(p.elevation-t.base)<=.05&&l(p));if(c)return c;let d=n.length>1?n.find(l):void 0;if(d)return d}return n[0]??e[0]}function qo(r){return Pe(r).rh}function qr(r,t=e=>`roof_${e+1}`){let e=r.settings.roof?.pitch??35,n=r.settings.wall_exterior,i=r.floors.filter(l=>l.rooms.some(c=>c.points.length>=3)).sort((l,c)=>c.elevation-l.elevation),o=[],s=[],a=l=>Math.round(l*1e3)/1e3;for(let l of i){let c=l.rooms.filter(y=>y.points.length>=3),d=[...new Set(c.flatMap(y=>y.points.map(x=>a(x[0]))))].sort((y,x)=>y-x),p=[...new Set(c.flatMap(y=>y.points.map(x=>a(x[1]))))].sort((y,x)=>y-x),u=d.length-1,h=p.length-1,f=(y,x)=>y.some(M=>B(x,M.points)),_=[];for(let y=0;y<h;y++){_.push([]);for(let x=0;x<u;x++){let M=[(d[x]+d[x+1])/2,(p[y]+p[y+1])/2];_[y].push(f(c,M)&&!f(s,M))}}let v=_.map(y=>y.map(()=>!1)),g=(y,x)=>_[x][y]&&!v[x][y],w=l.elevation+l.height;for(let y=0;y<h;y++)for(let x=0;x<u;x++){if(!g(x,y))continue;let M=x;for(;M+1<u&&g(M+1,y);)M++;let I=y;for(;I+1<h&&Array.from({length:M-x+1},(D,S)=>g(x+S,I+1)).every(Boolean);)I++;for(let D=y;D<=I;D++)for(let S=x;S<=M;S++)v[D][S]=!0;let $=d[x]-n,A=d[M+1]+n,H=p[y]-n,E=p[I+1]+n;Math.min(A-$,E-H)<.8||o.push({id:t(o.length),x0:a($),z0:a(H),x1:a(A),z1:a(E),shape:"gable",axis:A-$>=E-H?"x":"z",eave_a:a(w),eave_b:a(w),pitch_a:e,pitch_b:e,base:a(w),overhang:null})}s.push(...c)}return o}var Pn=Math.PI/180,Bp=1.13,Yr=1.72,le=.025,Mn=.07,jp=.25;function Ee(r,t){let e=[];for(let n of r.floors){if(t&&n.id!==t)continue;let{walls:i}=Ot(n.rooms,{exterior:r.settings.wall_exterior,interior:r.settings.wall_interior},n.walls??[]);for(let o of i){if(!o.exterior&&!o.free)continue;let s=o.b[0]-o.a[0],a=o.b[1]-o.a[1],l=Math.hypot(s,a);if(l<.5)continue;let c=a/l,d=-s/l,p=Math.min(n.height,o.height??n.height),u=o.sources.find(_=>_.room_id===o.roomLeft)?.edge??null,h={floorId:n.id,room:o.roomLeft,edge:u,free:!!o.free},f=(_,v,g,w)=>e.push({key:_,section:null,side:"top",flat:!1,o:v,eu:g,es:[0,1,0],n:w,lu:l,ls:p,pitch:90,span:()=>[0,l],facing:[w[0],w[2]],wall:h});f(`wall:${n.id}:${o.id}`,[o.a[0]+c*o.right,n.elevation,o.a[1]+d*o.right],[s/l,0,a/l],[c,0,d]),o.free&&f(`wall:${n.id}:${o.id}:back`,[o.b[0]-c*o.left,n.elevation,o.b[1]-d*o.left],[-s/l,0,-a/l],[-c,0,-d])}}return e}var tn="ground";function bm(r){let t=[...r.floors.filter(e=>e.rooms.some(n=>n.points.length>=3))].sort((e,n)=>e.elevation-n.elevation);return t.find(e=>e.elevation>-.5)??t[0]??r.floors[0]??null}function Kp(r,t){let e=(t.rotation??0)*Math.PI/180,n=[Math.cos(e),0,Math.sin(e)],i=[-Math.sin(e),0,Math.cos(e)],o=bm(r),s=n[0]*t.u+i[0]*t.v,a=n[2]*t.u+i[2]*t.v,l=o?o.elevation+(t.base!=null?t.base:Xi(o,s,a)):t.base??0;return{key:tn,section:null,side:"top",flat:!0,o:[0,l,0],eu:n,es:i,n:[0,1,0],lu:1e4,ls:1e4,pitch:0,span:()=>[-1e4,1e4],facing:[i[0],i[2]],unbounded:!0}}function qt(r,t,e=xt(r)){return t.face===tn?Kp(r,t):t.face.startsWith("wall:")?Ee(r,t.face.split(":")[1]).find(n=>n.key===t.face)??null:e.find(n=>n.key===t.face)??null}function Up(r,t,e){let n=Ee(r,e),i=r.settings.north??0,o=l=>{let c=Math.atan2(l.facing[0],-l.facing[1])*180/Math.PI-i;return l.lu*(1.3+Math.cos((c-180)*Math.PI/180))},s=[...n].sort((l,c)=>o(c)-o(l))[0];if(!s)return null;let a={...Jo(s,t),portrait:!1,rows:1};return a.cols=Math.max(1,Math.floor((s.lu-.8+le)/(Yr+le))),a.u=Math.round((s.lu-(a.cols*Yr+(a.cols-1)*le))/2*100)/100,a.v=Math.round(Math.max(0,s.ls-Bp-.3)*100)/100,a}function Jr(r,t){let e=r.floors.flatMap(o=>o.rooms.flatMap(s=>s.points)),n=e.length?Math.max(...e.map(o=>o[0]))+3:0,i=e.length?Math.min(...e.map(o=>o[1])):0;return{id:t,face:tn,u:Math.round(n*100)/100,v:Math.round(i*100)/100,rows:2,cols:4,portrait:!0,tilt:25,flip:!0,rotation:(r.settings.north??0)||0,look:"black",entity:null}}function Xr(r){return r.floors.filter(e=>e.rooms.some(n=>n.points.length>=3)).sort((e,n)=>n.elevation-e.elevation)[0]??null}function vm(r,t){let e=r.settings.roof?.frame;if(e&&e.length===4&&e.every(o=>Number.isFinite(o)))return e;let n=t.rooms.flatMap(o=>o.points.map(s=>s[0])),i=t.rooms.flatMap(o=>o.points.map(s=>s[1]));return[Math.min(...n),Math.min(...i),Math.max(...n),Math.max(...i)]}function xt(r){let t=r.settings.roof;if(!t||t.type==="none")return[];if(t.type==="custom")return(t.sections??[]).flatMap(x=>wm(x,Go(r,x,x.overhang??t.overhang)));let e=Xr(r);if(!e)return[];let[n,i,o,s]=vm(r,e),a=r.settings.wall_exterior+t.overhang,l=n-a,c=o+a,d=i-a,p=s+a,u=e.elevation+e.height;if(t.type==="flat")return[Gp("main",null,l,d,c,p,u+jp)];let h=c-l>=p-d,f=t.ridge==="short"?!h:h,_=(f?p-d:c-l)/2,v=_*Math.tan(t.pitch*Pn),g=(x,M,I)=>f?[x,u+I,(d+p)/2+M]:[(l+c)/2+M,u+I,x],[w,y]=f?[l,c]:[d,p];return[-1,1].map(x=>Yo(`main:${x<0?"a":"b"}`,null,x<0?"a":"b",g(w,x*_,0),g(y,x*_,0),g(w,0,v),t.pitch,()=>[0,y-w]))}function wm(r,t){let e=Gt(r),n=Pe(r),i=(y,x,M)=>{let[I,$]=e.at(y,x);return[I,M,$]},o=Math.max(0,t.a),s=Math.max(0,t.b),a=e.u0-Math.max(0,t.u0),l=e.u1+Math.max(0,t.u1),c=l-a;if(r.shape==="flat"||r.shape==="parapet"){let y=Gt({...r,rotation:0}),x=y.at(a,-o),M=y.at(l,e.w+s),I=Gp(r.id,r.id,Math.min(x[0],M[0]),Math.min(x[1],M[1]),Math.max(x[0],M[0]),Math.max(x[1],M[1]),r.eave_a+jp);return r.points&&r.points.length>=3?[{...I,rim:Ai(r,r.shape==="parapet"?0:Math.max(0,Math.min(t.a,t.b,t.u0,t.u1)))}]:[$m(I,ae(r))]}if(r.shape==="pent")return[Yo(`${r.id}:a`,r.id,"a",i(a,-o,n.y(-o)),i(l,-o,n.y(-o)),i(a,e.w+s,n.y(e.w+s)),r.pitch_a,()=>[0,c])];let d=jr(r),p=d?Kr(r,d):null,u=r.shape==="pyramid"||d?.[0]==="hip",h=r.shape==="pyramid"||d?.[1]==="hip",f=r.shape==="pyramid"?(e.u1-e.u0)/2:u?p.d0:0,_=r.shape==="pyramid"?(e.u1-e.u0)/2:h?p.d1:0,v=u?e.u0+f-a:0,g=h?l-(e.u1-_):0,w=[];if(n.vr>.3){let y=Math.hypot(n.vr+o,n.rh-n.y(-o));w.push(Yo(`${r.id}:a`,r.id,"a",i(a,-o,n.y(-o)),i(l,-o,n.y(-o)),i(a,n.vr,n.rh),r.pitch_a,x=>[v*(x/y),c-g*(x/y)]))}if(e.w-n.vr>.3){let y=Math.hypot(e.w+s-n.vr,n.rh-n.y(e.w+s));w.push(Yo(`${r.id}:b`,r.id,"b",i(l,e.w+s,n.y(e.w+s)),i(a,e.w+s,n.y(e.w+s)),i(l,n.vr,n.rh),r.pitch_b,x=>[g*(x/y),c-v*(x/y)]))}if(u||h){let y=n.y(-o),x=n.y(e.w+s),M=[];u&&M.push([`${r.id}:c`,"c",i(a,e.w+s,x),i(a,-o,y),i(e.u0+f,n.vr,n.rh)]),h&&M.push([`${r.id}:d`,"d",i(l,-o,y),i(l,e.w+s,x),i(e.u1-_,n.vr,n.rh)]);for(let[I,$,A,H,E]of M){let D=ym(I,r.id,$,A,H,E);D&&w.push(D)}}return w}function ym(r,t,e,n,i,o){let s=Ti(Sn(i,n));if(s<.3)return null;let a=Ze(Sn(i,n)),l=Sn(o,n),c=l[0]*a[0]+l[1]*a[1]+l[2]*a[2],d=[l[0]-a[0]*c,l[1]-a[1]*c,l[2]-a[2]*c],p=Ti(d);if(p<.3)return null;let u=Ze(d),h=Ze(Yp(a,u));h[1]<0&&(h=[-h[0],-h[1],-h[2]]);let f=Ze([-u[0],0,-u[2]]),_=Math.atan2(u[1],Math.hypot(u[0],u[2]))/Pn;return{key:r,section:t,side:e,flat:!1,o:n,eu:a,es:u,n:h,lu:s,ls:p,pitch:_,span:g=>{let w=Math.min(1,Math.max(0,g/p));return[c*w,s-(s-c)*w]},facing:[f[0],f[2]]}}function Yo(r,t,e,n,i,o,s,a){let l=Ze(Sn(i,n)),c=Ze(Sn(o,n)),d=Ze(Yp(l,c));d[1]<0&&(d=[-d[0],-d[1],-d[2]]);let p=Ze([-c[0],0,-c[2]]);return{key:r,section:t,side:e,flat:!1,o:n,eu:l,es:c,n:d,lu:Ti(Sn(i,n)),ls:Ti(Sn(o,n)),pitch:s,span:a,facing:[p[0],p[2]]}}function $m(r,t){if(!t)return r;let e=a=>{let[l,c]=Ut({p:[0,0],c:t.c,s:t.s},[a[0],a[2]]);return[l,a[1],c]},[n,i]=Ut(t,[r.o[0],r.o[2]]),[o,s]=Ut({p:[0,0],c:t.c,s:t.s},r.facing);return{...r,o:[n,r.o[1],i],eu:e(r.eu),es:e(r.es),n:e(r.n),facing:[o,s]}}function Gp(r,t,e,n,i,o,s){let a=i-e>=o-n,l=a?i-e:o-n,c=a?o-n:i-e;return{key:`${r}:top`,section:t,side:"top",flat:!0,o:[e,s,n],eu:a?[1,0,0]:[0,0,1],es:a?[0,0,1]:[1,0,0],n:[0,1,0],lu:l,ls:c,pitch:0,span:()=>[0,l],facing:a?[0,1]:[1,0]}}function Yn(r){let t=r.module_w||Bp,e=r.module_h||Yr;return r.portrait===!1?[e,t]:[t,e]}function Fi(r){return r.layout?.length?r.layout.map(t=>Math.max(0,Math.min(60,Math.round(t)))):Array.from({length:Math.max(1,r.rows)},()=>Math.max(1,r.cols))}function Zr(r,t){return r.flat?Math.min(45,Math.max(0,t.tilt??15))*Pn:r.wall?Math.min(90,Math.max(0,t.tilt??0))*Pn:0}function Qn(r,t){let[e,n]=Yn(t),i=Fi(t),o=Math.max(1,...i),a=(i.length-1)*ta(r,t)+n*Math.cos(Zr(r,t));return[o*e+(o-1)*le,a]}function ta(r,t){let[,e]=Yn(t),n=Zr(r,t);return r.wall?e*Math.cos(n)+le:r.flat?e*Math.cos(n)+Math.max(.3,2*e*Math.sin(n)):e+le}function Le(r,t,e=!1){let[n,i]=Yn(t),o=[],s=Zr(r,t),a=i*Math.cos(s),l=ta(r,t),c=Fi(t),d=Math.max(1,...c),p=new Set(t.skip??[]),u=!!r.wall&&n>r.lu+1e-6,h=(_,v,g)=>[r.o[0]+r.eu[0]*_+r.es[0]*v+r.n[0]*g,r.o[1]+r.eu[1]*_+r.es[1]*v+r.n[1]*g,r.o[2]+r.eu[2]*_+r.es[2]*v+r.n[2]*g],f=(_,v)=>{if(r.unbounded)return!0;if(v<-1e-6||v>r.ls+1e-6)return!1;let[g,w]=r.span(v);return _>=g-1e-6&&_<=w+1e-6};return c.forEach((_,v)=>{let g=t.align==="right"?d-_:t.align==="center"?(d-_)/2:0;for(let w=0;w<_;w++){let y=`${v}:${w}`,x=p.has(y);if(x&&!e)continue;let M=t.u+(w+g)*(n+le),I=t.v+v*l,$=M+n,A=I+(r.flat||r.wall?a:i);if(u){if(!(f((M+$)/2,I)&&f((M+$)/2,A)))continue}else if(![[M,I],[$,I],[$,A],[M,A]].every(([C,T])=>f(C,T)))continue;if(r.wall&&s>.001){let C=Mn+i*Math.sin(s),[T,O]=t.flip?[C,Mn]:[Mn,C],W=[h(M,I,T),h($,I,T),h($,A,O),h(M,A,O)],L=t.flip?I:A,U=[M+.05,$-.05].map(G=>[h(G,L,0),h(G,L,C)]);o.push({corners:W,posts:U,cell:y,skipped:x});continue}if(!r.flat){o.push({corners:[h(M,I,Mn),h($,I,Mn),h($,A,Mn),h(M,A,Mn)],posts:[],cell:y,skipped:x});continue}let H=.15,E=H+i*Math.sin(s),[D,S]=t.flip?[A,I]:[I,A],R=[h(M,D,H),h($,D,H),h($,S,E),h(M,S,E)];o.push({corners:R,posts:[M+.05,$-.05].flatMap(C=>[[h(C,D,0),h(C,D,H)],[h(C,S,0),h(C,S,E)]]),cell:y,skipped:x})}}),o}function Qo(r,t){let e=[r.eu[0],r.eu[2]],n=[r.es[0],r.es[2]],i=[t[0]-r.o[0],t[1]-r.o[2]],o=e[0]*n[1]-e[1]*n[0];if(Math.abs(o)<1e-9)return null;let s=(i[0]*n[1]-i[1]*n[0])/o,a=(e[0]*i[1]-e[1]*i[0])/o;if(a<0||a>r.ls)return null;let[l,c]=r.span(a);return s>=l&&s<=c?{u:s,s:a}:null}function qp(r,t){let e=null;for(let n of r){if(n.wall){let s=[t[0]-n.o[0],t[1]-n.o[2]],a=s[0]*n.eu[0]+s[1]*n.eu[2],l=s[0]*n.n[0]+s[1]*n.n[2];if(a>=0&&a<=n.lu&&l>=-.05&&l<=.35)return{face:n,u:a,s:Number.NaN};a>=0&&a<=n.lu&&l>.35&&l<=.8&&!e&&(e={face:n,u:a,s:Number.NaN,y:-1/0});continue}let i=Qo(n,t);if(!i)continue;let o=n.o[1]+n.es[1]*i.s;(!e||o>e.y)&&(e={face:n,...i,y:o})}return e?{face:e.face,u:e.u,s:e.s}:null}function Jn(r,t){if(r.unbounded)return{u:t.u,v:t.v};let[e,n]=Qn(r,t),i=s=>Math.floor(s*100+1e-6)/100;return{u:r.wall&&e>r.lu?Math.round((r.lu-e)/2*100)/100:i(Math.min(Math.max(0,t.u),Math.max(0,r.lu-e))),v:i(Math.min(Math.max(0,t.v),Math.max(0,r.ls-n)))}}function Jo(r,t){let e={id:t,face:r.key,u:0,v:0,rows:1,cols:1,portrait:!0,tilt:r.flat?15:null,flip:!1,entity:null,look:"black"},[n]=Yn(e),i=.4,o=ta(r,e),[s,a]=r.span(r.ls/2);for(e.cols=Math.max(1,Math.floor((a-s-2*i+le)/(n+le))),e.rows=Math.max(1,Math.min(4,Math.floor((r.ls-2*i)/o)));e.cols>1&&Le(r,{...e,u:Qr(r,e),v:i}).length<e.rows*e.cols;)e.cols--;return e.u=Qr(r,e),e.v=i,e}function ea(r,t){let e={...t,face:r.key,tilt:r.flat?t.tilt??15:null,rotation:null,flip:!1};return r.wall&&Object.assign(e,xm(r,e)),e.u=Qr(r,e),e.v=.4,{...e,...Jn(r,e)}}function xm(r,t){let e=i=>Math.floor((r.lu+le+1e-6)/(Yn({...t,portrait:i})[0]+le)),n=t.portrait===!1&&e(!1)<1?!0:t.portrait;return{portrait:n,cols:Math.max(1,Math.min(Math.max(...Fi(t)),e(n!==!1))),layout:void 0,skip:void 0}}function Qr(r,t){let[e]=Yn(t),n=t.cols*e+(t.cols-1)*le;return Math.round((r.lu-n)/2*100)/100}function na(r,t){let e=(Math.atan2(r.facing[0],-r.facing[1])/Pn-t+720)%360;return["n","ne","e","se","s","sw","w","nw"][Math.round(e/45)%8]}function Xo(r,t){let e=n=>{if(n.flat)return n.lu*n.ls*.8;let i=(Math.atan2(n.facing[0],-n.facing[1])/Pn-t+720)%360,o=Math.cos((i-180)*Pn);return n.lu*n.ls*(1.2+o)};return[...r].sort((n,i)=>e(i)-e(n))[0]??null}function Sn(r,t){return[r[0]-t[0],r[1]-t[1],r[2]-t[2]]}function Ti(r){return Math.hypot(r[0],r[1],r[2])}function Ze(r){let t=Ti(r)||1;return[r[0]/t,r[1]/t,r[2]/t]}function Yp(r,t){return[r[1]*t[2]-r[2]*t[1],r[2]*t[0]-r[0]*t[2],r[0]*t[1]-r[1]*t[0]]}var Qp=.78,Jp=1.18;function Xn(r){return{id:r.id,face:r.face,u:r.u,v:r.v,rows:1,cols:1,portrait:!0,tilt:0,module_w:r.w||Qp,module_h:r.h||Jp}}function Xp(r,t){let e=Le(r,Xn(t))[0];if(!e)return null;let n=i=>[i[0]-r.n[0]*.05,i[1]-r.n[1]*.05,i[2]-r.n[2]*.05];return[n(e.corners[0]),n(e.corners[1]),n(e.corners[2]),n(e.corners[3])]}function ia(r,t){let e=Qp,n=Jp,[i,o]=r.span(r.ls/2);return{id:t,face:r.key,u:Math.round((i+o-e)/2*100)/100,v:Math.round(Math.max(0,Math.min(r.ls-n,r.ls*.45-n/2))*100)/100,w:null,h:null,cover:null,contact:null,tilt:null}}function zi(r,t,e){let n=Kp(r,t),[i,o]=Qn(n,t),s=n.eu[0]*(t.u+i/2)+n.es[0]*(t.v+o/2),a=n.eu[2]*(t.u+i/2)+n.es[2]*(t.v+o/2),l=e*Math.PI/180,c=[Math.cos(l),Math.sin(l)],d=[-Math.sin(l),Math.cos(l)],p=s*c[0]+a*c[1]-i/2,u=s*d[0]+a*d[1]-o/2,h=f=>Math.round(f*100)/100;return{u:h(p),v:h(u),rotation:(Math.round(e)%360+360)%360}}function Oi(r,t){let[e,n]=Qn(r,t);return[r.o[0]+r.eu[0]*(t.u+e/2)+r.es[0]*(t.v+n/2),r.o[2]+r.eu[2]*(t.u+e/2)+r.es[2]*(t.v+n/2)]}function oa(r,t,e){let n=e[0]*r.n[0]+e[1]*r.n[1]+e[2]*r.n[2];if(Math.abs(n)<1e-6)return null;let i=((r.o[0]-t[0])*r.n[0]+(r.o[1]-t[1])*r.n[1]+(r.o[2]-t[2])*r.n[2])/n;if(i<=0)return null;let o=[t[0]+e[0]*i-r.o[0],t[1]+e[1]*i-r.o[1],t[2]+e[2]*i-r.o[2]],s=o[0]*r.eu[0]+o[1]*r.eu[1]+o[2]*r.eu[2],a=o[0]*r.es[0]+o[1]*r.es[1]+o[2]*r.es[2];return{t:i,u:s,s:a}}function Zp(r,t,e){if(r.unbounded)return!0;if(e<0||e>r.ls)return!1;let[n,i]=r.span(e);return t>=n&&t<=i}function th(r,t,e,n){for(let i of Le(r,t)){let o=i.corners.map(d=>{let p=[d[0]-r.o[0],d[1]-r.o[1],d[2]-r.o[2]];return[p[0]*r.eu[0]+p[1]*r.eu[1]+p[2]*r.eu[2],p[0]*r.es[0]+p[1]*r.es[1]+p[2]*r.es[2]]}),[s,a]=[Math.min(...o.map(d=>d[0])),Math.max(...o.map(d=>d[0]))],[l,c]=[Math.min(...o.map(d=>d[1])),Math.max(...o.map(d=>d[1]))];if(e>=s-.05&&e<=a+.05&&n>=l-.05&&n<=c+.05)return!0}return!1}var ne=.03,Zo=r=>r&&r!=="none"?r:null;function ra(r,t=e=>Zo(e.power)){let e={grid:null,gridExport:null,solar:[],battery:[],charge:[],batteries:[],soc:[]};for(let n of r.floors)for(let i of n.furniture){let o=t(i);if(i.type==="meter")e.grid??=o,e.gridExport??=Zo(i.export);else if(i.type==="inverter"&&o&&!e.solar.includes(o))e.solar.push(o);else if(i.type==="home_battery"){o&&!e.battery.includes(o)&&e.battery.push(o);let s=Zo(i.charge);s&&!e.charge.includes(s)&&e.charge.push(s),(o||s)&&e.batteries.push({power:o,charge:s});let a=Zo(i.soc);a&&!e.soc.includes(a)&&e.soc.push(a)}}return e}function aa(r){if(is(r))return r.energy.meter;for(let t of r.floors){let e=t.furniture.find(n=>n.type==="meter");if(e)return{floor_id:t.id,x:e.x,z:e.z}}return r.energy.meter}function is(r){let t=r.energy.meter;return!!r.energy.hub_point&&!!t&&r.floors.some(e=>e.id===t.floor_id)}function ah(r){let t=n=>r.energy_sources?.find(i=>i.type===n)?.stat_energy_from??null,e=n=>n&&n.startsWith("sensor.")?n:null;return{gas:e(t("gas")),water:e(t("water"))}}function ts(r,t,e="power"){if(!t)return null;let n=r.entities?.[t]?.device_id;if(!n)return null;let i=Object.keys(r.states).filter(a=>a.startsWith("sensor.")&&r.entities?.[a]?.device_id===n&&r.states[a]?.attributes.device_class===e);if(i.length<=1)return i[0]??null;let o=i.filter(a=>!/(phase|_l[123]\b|_[abc]$|today|daily|heute)/.test(a)),s=t.replace(/^sensor\./,"").replace(/_?(energy|energie|total|today|daily|kwh|import|export|consumption|production)/g,"");return o.find(a=>s&&a.includes(s))??o[0]??i[0]}function lh(r,t){let e={};for(let n of t.energy_sources??[])if(n.type==="grid"){let i=n.flow_from?.[0]?.stat_energy_from??n.flow_to?.[0]?.stat_energy_to,o=ts(r,i);o&&!e.grid&&(e.grid=o)}else if(n.type==="solar"){let i=ts(r,n.stat_energy_from);i&&!e.solar&&(e.solar=i)}else if(n.type==="battery"){let i=ts(r,n.stat_energy_from??n.stat_energy_to);i&&!e.battery&&(e.battery=i);let o=ts(r,n.stat_energy_from??n.stat_energy_to,"battery");o&&!e.battery_soc&&(e.battery_soc=o)}return e}var dh=.07;function Ie(r,t=!1){if(!r)return null;let e=Number(r.state);if(!Number.isFinite(e))return null;let n=String(r.attributes.unit_of_measurement??"W"),i=n==="kW"?e*1e3:n==="MW"?e*1e6:e;return t?-i:i}function ch(r,t){return Js(r,t)}function km(r,t,e){let n=(t.settings.roof.strings??[]).filter(i=>(e===void 0||i.inverter===e)&&i.entity&&i.entity!=="none").map(i=>Ie(r.states[i.entity])).filter(i=>i!==null);return n.length?n.reduce((i,o)=>i+Math.max(0,o),0):null}function Mm(r,t){return t===null?r:r===null||Math.max(0,r)<5&&t>50?t:r}function ph(r,t,e,n=ra(t)){let i=t.energy,o=i.grid??n.grid,s=o?Ie(r.states[o],i.grid_invert):null;if(!i.grid&&n.gridExport){let _=Math.max(0,Ie(r.states[n.gridExport])??0);s=Math.max(0,s??0)-_}let a=i.solar?Ie(r.states[i.solar]):null;if(!i.solar&&n.solar.length){let _=n.solar.map(v=>Ie(r.states[v])).filter(v=>v!==null);a=_.length?_.reduce((v,g)=>v+g,0):null}a=Mm(a,km(r,t));let l=i.battery?Ie(r.states[i.battery],i.battery_invert):null;if(!i.battery&&n.batteries.length){let _=n.batteries.map(v=>{if(v.charge){let g=v.power?Math.max(0,Ie(r.states[v.power])??0):0,w=Math.max(0,Ie(r.states[v.charge])??0);return g-w}return v.power?Ie(r.states[v.power],i.battery_invert):null}).filter(v=>v!==null);l=_.length?_.reduce((v,g)=>v+g,0):null}let d=(i.battery_soc?[i.battery_soc]:n.soc).map(_=>Number(r.states[_]?.state)).filter(_=>Number.isFinite(_)),p=d.length?d.reduce((_,v)=>_+v,0)/d.length:NaN,u=i.tariff?r.states[i.tariff]:void 0,h=Number(u?.state),f=i.consumption?Ie(r.states[i.consumption]):null;return f!==null?f=Math.max(0,f):s!==null||a!==null||l!==null?f=Math.max(0,(s??0)+Math.max(0,a??0)+(l??0)):e.length&&(f=e.reduce((_,v)=>_+v.power,0)),{grid:s,solar:a===null?null:Math.max(0,a),battery:l,soc:Number.isFinite(p)?p:null,tariff:u&&Number.isFinite(h)?{value:h,unit:String(u.attributes.unit_of_measurement??"")}:null,consumption:f}}function En(r,t){return r.pos.push(t),r.adj.push([]),r.pos.length-1}function en(r,t,e){let n=Math.hypot(r.pos[t][0]-r.pos[e][0],r.pos[t][1]-r.pos[e][1]);r.adj[t].push({to:e,w:n}),r.adj[e].push({to:t,w:n})}function Sm(r,t){let e=r.length,n=r.map((i,o)=>{let s=r[(o+1)%e],a=s[0]-i[0],l=s[1]-i[1],c=Math.hypot(a,l)||1,d=-l/c,p=a/c;return{p:[i[0]+d*t[o],i[1]+p*t[o]],d:[a/c,l/c],n:[d,p]}});return r.map((i,o)=>{let s=n[(o-1+e)%e],a=n[o],l=s.d[0]*a.d[1]-s.d[1]*a.d[0];if(Math.abs(l)<1e-6)return[i[0]+a.n[0]*t[o],i[1]+a.n[1]*t[o]];let c=((a.p[0]-s.p[0])*a.d[1]-(a.p[1]-s.p[1])*a.d[0])/l;return[s.p[0]+s.d[0]*c,s.p[1]+s.d[1]*c]})}function Pm(r){return Et(r.points)>=0?{pts:r.points,flipped:!1}:{pts:[...r.points].reverse(),flipped:!0}}function la(r,t,e){let n={pos:[],adj:[],rings:new Map},{walls:i}=Ot(r.rooms,{exterior:t,interior:e},r.walls??[]);for(let o of r.rooms){if(o.points.length<3)continue;let{pts:s,flipped:a}=Pm(o),l=s.length,c=s.map((u,h)=>{let f=a?(l-2-h+l)%l:h,_=i.some(v=>!v.exterior&&v.sources.some(g=>g.room_id===o.id&&g.edge===f));return dh+(_?e/2:0)}),d=Sm(s,c).map(u=>En(n,u)),p=d.map((u,h)=>[u,d[(h+1)%l]]);for(let[u,h]of p)en(n,u,h);n.rings.set(o.id,p)}for(let o of i){if(o.exterior||!o.roomLeft||!o.roomRight)continue;let s=[(o.a[0]+o.b[0])/2,(o.a[1]+o.b[1])/2],a=Li(n,o.roomLeft,s),l=Li(n,o.roomRight,s);a!==null&&l!==null&&en(n,a,l)}return Im(n),n}var Em=1;function Im(r){let t=[...r.rings.entries()];for(;;){let e=new Array(r.pos.length).fill(-1),n=0;for(let s=0;s<r.pos.length;s++){if(e[s]>=0)continue;let a=[s];for(e[s]=n;a.length;)for(let{to:l}of r.adj[a.pop()])e[l]<0&&(a.push(l),e[l]=n);n++}if(n<2)return;let i=null;for(let[,s]of t)for(let a of new Set(s.flat()))for(let[l,c]of t)if(e[c[0][0]]!==e[a])for(let[d,p]of c){let u=r.pos[a],h=r.pos[d],f=r.pos[p],_=f[0]-h[0],v=f[1]-h[1],g=Math.min(1,Math.max(0,((u[0]-h[0])*_+(u[1]-h[1])*v)/(_*_+v*v||1))),w=Math.hypot(u[0]-h[0]-_*g,u[1]-h[1]-v*g);(!i||w<i.d)&&(i={a,room:l,d:w})}if(!i||i.d>Em+2*dh)return;let o=Li(r,i.room,r.pos[i.a]);if(o===null)return;en(r,i.a,o)}}function Li(r,t,e){let n=r.rings.get(t);if(!n)return null;let i=null;for(let s of n){let a=r.pos[s[0]],l=r.pos[s[1]],c=l[0]-a[0],d=l[1]-a[1],p=c*c+d*d||1,u=Math.min(1,Math.max(0,((e[0]-a[0])*c+(e[1]-a[1])*d)/p)),h=[a[0]+c*u,a[1]+d*u],f=Math.hypot(e[0]-h[0],e[1]-h[1]);(!i||f<i.d)&&(i={seg:s,q:h,d:f})}if(!i)return null;let o=En(r,i.q);return en(r,o,i.seg[0]),en(r,o,i.seg[1]),o}function es(r,t,e){let n=r.pos[e],i=Li(r,t.id,n);if(i===null)return!1;let o=r.pos[i],s=r.pos[r.adj[i][0].to],a=r.pos[r.adj[i][1].to],l=Math.hypot(a[0]-s[0],a[1]-s[1])||1,c=[(a[0]-s[0])/l,(a[1]-s[1])/l],d=(n[0]-o[0])*c[0]+(n[1]-o[1])*c[1],p=(n[1]-o[1])*c[0]-(n[0]-o[0])*c[1];if(Math.abs(d)<.01||Math.abs(p)<.01)return en(r,e,i),!0;let u=[o[0]+c[0]*d,o[1]+c[1]*d],h=[o[0]-c[1]*p,o[1]+c[0]*p],f=En(r,B(h,t.points)||!B(u,t.points)?h:u);return en(r,i,f),en(r,f,e),!0}function Di(r,t){let e=r.rooms.filter(o=>o.points.length>=3),n=e.find(o=>B(t,o.points));if(n)return n;let i=null;for(let o of e)for(let s of o.points){let a=Math.hypot(t[0]-s[0],t[1]-s[1]);(!i||a<i.d)&&(i={room:o,d:a})}return i?.room??null}function hh(r,t){let e=r.pos.map(()=>1/0),n=r.pos.map(()=>-1),i=r.pos.map(()=>!1);for(e[t]=0;;){let o=-1;for(let s=0;s<e.length;s++)!i[s]&&e[s]<1/0&&(o<0||e[s]<e[o])&&(o=s);if(o<0)break;i[o]=!0;for(let{to:s,w:a}of r.adj[o])e[o]+a<e[s]-1e-9&&(e[s]=e[o]+a,n[s]=o)}return{dist:e,prev:n}}function eh(r,t){return r.every(e=>t[e].kind==="battery")?"battery":r.every(e=>t[e].kind==="wallbox")?"wallbox":"consumer"}var nh=new WeakMap;function Am(r,t){let e=aa(r),n=r.floors.find(d=>d.id===e.floor_id),i=[],{wall_exterior:o,wall_interior:s}=r.settings,a=new Map,l=new Map;t.forEach((d,p)=>l.set(d.floorId,[...l.get(d.floorId)??[],p]));let c=r.floors.filter(d=>l.has(d.id));for(let d of c){if(d.id===n.id)continue;let p=d.elevation>n.elevation,u=l.get(d.id),h=eh(u,t);i.push({floorId:n.id,a:[e.x,ne,e.z],b:[e.x,p?n.height:-.2,e.z],dist:0,members:u,kind:h});let f=Math.abs(d.elevation-n.elevation);i.push({floorId:d.id,a:[e.x,p?-.2:d.height,e.z],b:[e.x,ne,e.z],dist:f,members:u,kind:h}),a.set(d.id,f+.25)}for(let d of c){let p=la(d,o,s),u=Di(d,[e.x,e.z]);if(!u)continue;let h=En(p,[e.x,e.z]);if(!es(p,u,h))continue;let f=[];for(let y of l.get(d.id)){let x=t[y],M=Di(d,[x.x,x.z]);if(!M)continue;let I=En(p,[x.x,x.z]);es(p,M,I)&&f.push({node:I,member:y})}let{dist:_,prev:v}=hh(p,h),g=new Map;for(let y of f)if(Number.isFinite(_[y.node]))for(let x=y.node;v[x]>=0;x=v[x]){let M=v[x],I=`${M}>${x}`,$=g.get(I)??{a:M,b:x,members:[]};$.members.push(y.member),g.set(I,$)}let w=a.get(d.id)??0;for(let{a:y,b:x,members:M}of g.values()){let I=p.pos[y],$=p.pos[x],A=eh(M,t);i.push({floorId:d.id,a:[I[0],ne,I[1]],b:[$[0],ne,$[1]],dist:w+_[y],members:M,kind:A})}}return i}function uh({building:r,consumers:t,summary:e,battery:n,fieldPower:i,devicePower:o}){let s=aa(r);if(!s)return[];let a=r.floors.find(E=>E.id===s.floor_id);if(!a)return[];let l=E=>o?.get(E),c=sa(r,"inverter"),d=sa(r,"home_battery");!d.length&&n&&d.push({id:"battery",type:"home_battery",floorId:n.floorId,x:n.x,z:n.z,h:1.1,variant:null});let p=E=>{let D=null;for(let S of c)S.floorId===E.floorId&&(!D||Math.hypot(S.x-E.x,S.z-E.z)<Math.hypot(D.x-E.x,D.z-E.z))&&(D=S);return D},u=E=>l(E.id)??(d.length===1?e.battery??0:0),h=new Map;for(let E of d){let D=p(E);D&&h.set(E.id,D)}let f=t.map(E=>({floorId:E.floorId,x:E.x,z:E.z,kind:E.wallbox?"wallbox":"consumer",power:E.power}));for(let E of d)!h.has(E.id)&&e.battery!==null&&f.push({floorId:E.floorId,x:E.x,z:E.z,kind:"battery",power:Math.abs(u(E))});let _=`${s.floor_id}:${s.x},${s.z}|${f.map(E=>`${E.floorId}:${E.x},${E.z}:${E.kind}`).join(";")}`,v=nh.get(r);v||nh.set(r,v=new Map);let g=v.get(_);g||(g=Am(r,f),v.clear(),v.set(_,g));let w=g.map(E=>({floorId:E.floorId,a:E.a,b:E.b,dist:E.dist,power:E.members.reduce((D,S)=>D+f[S].power,0),kind:E.kind})),y=e.grid!==null?ns(r):null,x=r.settings.roof.cables??[],M=E=>x.find(D=>D.id===E),I=(E,D)=>E.map(S=>({...S,key:D}));if(y){let E=e.grid>=0,D=M("grid"),S=D?Hi(r,D,[y.end[0],a.elevation+Math.max(ne,y.height),y.end[1]],[s.x,a.elevation+.4+1.1,s.z]):[...y.height>.05?[[y.end[0],y.height,y.end[1]]]:[],[y.end[0],ne,y.end[1]],[y.wall[0],ne,y.wall[1]],[s.x,ne,s.z]],R=D?Zn(r,E?S:[...S].reverse(),Math.abs(e.grid),E?"grid":"export",a):mh(a.id,E?S:[...S].reverse(),Math.abs(e.grid),E?"grid":"export",0);w.push(...I(R,"grid"))}if(e.battery!==null&&e.battery>0)for(let E of w)E.kind==="battery"&&([E.a,E.b]=[E.b,E.a]);let $=r.settings.roof.solar??[],A=r.settings.roof.strings??[],H=new Map;if(i&&$.length){let E=[...xt(r),...Ee(r)];for(let D of $){let S=i.get(D.id)??0,R=D.string?A.find(j=>j.id===D.string)?.inverter:null,C=R?d.find(j=>j.id===R)??null:null,T=R&&!C?c.find(j=>j.id===R)??null:null;if(C){let j=h.get(C.id);j&&H.set(j.id,(H.get(j.id)??0)+S);let Y=C.variant==="wall"?.5+C.h:.9,X=M(`solar:${D.id}`),K=X?sh(r,D):null,st=r.floors.find(St=>St.id===C.floorId);X&&K&&st?w.push(...I(Zn(r,Hi(r,X,K,[C.x,st.elevation+Y,C.z]),S,"solar",st),`solar:${D.id}`)):w.push(...I(rh(r,D,S,C,Y),`solar:${D.id}`));continue}if(!T&&c.length){let j=qt(r,D,E),Y=j?Oi(j,D):[D.u,D.v];T=c.reduce((X,K)=>!X||Math.hypot(K.x-Y[0],K.z-Y[1])<Math.hypot(X.x-Y[0],X.z-Y[1])?K:X,null)}T&&H.set(T.id,(H.get(T.id)??0)+S);let O=T??{floorId:s.floor_id,x:s.x,z:s.z},W=T?1.1+T.h:1.5,L=M(`solar:${D.id}`),U=L?sh(r,D):null,G=r.floors.find(j=>j.id===O.floorId);L&&U&&G?w.push(...I(Zn(r,Hi(r,L,U,[O.x,G.elevation+W,O.z]),S,"solar",G),`solar:${D.id}`)):w.push(...I(rh(r,D,S,O,W),`solar:${D.id}`))}}else e.solar!==null&&!c.length&&w.push({floorId:a.id,a:[s.x+.08,a.height+.6,s.z+.08],b:[s.x+.08,ne,s.z+.08],dist:0,power:e.solar,kind:"solar"});for(let E of c){let D=1.1+E.h,S=d.filter(T=>h.get(T.id)===E),R=l(E.id);if(R===void 0){R=H.get(E.id)??(c.length===1?e.solar??0:0);for(let T of S)R+=u(T)}let C=r.floors.find(T=>T.id===E.floorId);if(e.solar!==null||e.battery!==null){let T=M(`inv:${E.id}`),O=da(r,E.id)?ns(r):null,W=O?{floorId:O.floorId,x:O.end[0],z:O.end[1],y:Math.max(ne,O.height)}:{floorId:s.floor_id,x:s.x,z:s.z,y:1.5},L=O?r.floors.find(G=>G.id===O.floorId)??a:a,U=T&&C?Zn(r,Hi(r,T,[E.x,C.elevation+D,E.z],[W.x,L.elevation+W.y,W.z]),Math.max(0,R),"inverter",C):oh(r,E,D,W,W.y,Math.max(0,R),"inverter",0);w.push(...I(U,`inv:${E.id}`))}for(let T of S){let O=u(T);if(e.battery===null&&l(T.id)===void 0)continue;let W=T.variant==="wall"?.5+T.h:.9,L=M(`bat:${T.id}`),U=L&&C?Zn(r,Hi(r,L,[E.x,C.elevation+D-.1,E.z],[T.x,C.elevation+W,T.z]),Math.abs(O),"battery",C):oh(r,E,D-.1,T,W,Math.abs(O),"battery",0);w.push(...I(O<=0?U:U.map(G=>({...G,a:G.b,b:G.a})).reverse(),`bat:${T.id}`))}}return w}function ns(r){let t=aa(r),e=t?r.floors.find(h=>h.id===t.floor_id):void 0;if(!t||!e)return null;let{wall_exterior:n,wall_interior:i}=r.settings,{walls:o}=Ot(e.rooms,{exterior:n,interior:i},e.walls??[]),s=sa(r,"grid_point")[0],a=o.filter(h=>h.exterior);if(s){let h=null;for(let v of a){let g=v.b[0]-v.a[0],w=v.b[1]-v.a[1],y=s.x-t.x,x=s.z-t.z,M=y*w-x*g;if(Math.abs(M)<1e-9)continue;let I=((v.a[0]-t.x)*w-(v.a[1]-t.z)*g)/M,$=((v.a[0]-t.x)*x-(v.a[1]-t.z)*y)/M;if(I<=0||I>1||$<0||$>1||h&&I>=h.t)continue;let A=Math.hypot(g,w)||1;h={q:[t.x+y*I,t.z+x*I],out:[w/A,-g/A],t:I}}let f=h?[h.q[0]+h.out[0]*(n/2+.05),h.q[1]+h.out[1]*(n/2+.05)]:[t.x,t.z],_=r.floors.flatMap(v=>v.furniture).find(v=>v.id===s.id)?.mount_y??0;return{floorId:e.id,wall:f,end:[s.x,s.z],height:Math.max(0,_)}}let l=null;for(let h of a){let f=h.b[0]-h.a[0],_=h.b[1]-h.a[1],v=f*f+_*_||1,g=Math.min(1,Math.max(0,((t.x-h.a[0])*f+(t.z-h.a[1])*_)/v)),w=[h.a[0]+f*g,h.a[1]+_*g],y=Math.hypot(t.x-w[0],t.z-w[1]),x=Math.sqrt(v);(!l||y<l.d)&&(l={q:w,out:[_/x,-f/x],d:y})}if(!l)return null;let{q:c,out:d}=l,p=0;for(let h of r.floors)for(let f of h.outdoor??[]){let _=f.points.length;for(let v=0;v<_;v++){let g=f.points[v],w=f.points[(v+1)%_],y=w[0]-g[0],x=w[1]-g[1],M=d[0]*x-d[1]*y;if(Math.abs(M)<1e-9)continue;let I=((g[0]-c[0])*x-(g[1]-c[1])*y)/M,$=((g[0]-c[0])*d[1]-(g[1]-c[1])*d[0])/M;I>0&&$>=0&&$<=1&&(p=Math.max(p,Math.min(15,I)))}}let u=p>n+1?p:n+2.5;return{floorId:e.id,wall:[c[0]+d[0]*(n/2+.05),c[1]+d[1]*(n/2+.05)],end:[c[0]+d[0]*u,c[1]+d[1]*u],height:0}}function da(r,t){return r.floors.some(e=>e.furniture.some(n=>n.id===t&&n.type==="inverter"&&n.cable_to==="grid"))}function sa(r,t){let e=[];for(let n of r.floors)for(let i of n.furniture)i.type===t&&e.push({id:i.id,type:i.type,floorId:n.id,x:i.x,z:i.z,h:i.h,variant:i.variant??null});return e}var ih=new WeakMap;function fh(r,t,e,n){let i=`${t.id}:${e.join(",")}>${n.join(",")}`,o=ih.get(r);o||ih.set(r,o=new Map);let s=o.get(i);if(s)return s;let{wall_exterior:a,wall_interior:l}=r.settings,c=la(t,a,l),d=[e,n],p=Di(t,e),u=Di(t,n);if(p&&u){let h=En(c,e),f=En(c,n);if(es(c,p,h)&&es(c,u,f)){let{dist:_,prev:v}=hh(c,h);if(Number.isFinite(_[f])){d.length=0;for(let g=f;g>=0;g=v[g])d.unshift(c.pos[g])}}}return o.set(i,d),d}function oh(r,t,e,n,i,o,s,a){let l=r.floors.find(p=>p.id===t.floorId);if(!l||t.floorId!==n.floorId)return[];let c=fh(r,l,[t.x,t.z],[n.x,n.z]),d=[[t.x,e,t.z],...c.map(p=>[p[0],ne,p[1]]),[n.x,i,n.z]];return mh(l.id,d,o,s,a)}function mh(r,t,e,n,i){let o=[];for(let s=0;s+1<t.length;s++){let a=t[s],l=t[s+1],c=Math.hypot(l[0]-a[0],l[1]-a[1],l[2]-a[2]);c<1e-4||(o.push({floorId:r,a,b:l,dist:i,power:e,kind:n}),i+=c)}return o}function Hi(r,t,e,n){let o=(r.floors.find(s=>s.id===t.floor_id)?.elevation??0)+Math.max(ne,t.height);return[e,...t.points.map(s=>[s[0],o,s[1]]),n]}function sh(r,t){let e=qt(r,t,[...xt(r),...Ee(r)]);if(!e)return null;let[n,i]=Qn(e,t),o=t.u+n/2,s=e.unbounded?t.v+i/2:t.v;return[e.o[0]+e.eu[0]*o+e.es[0]*s,e.o[1]+e.eu[1]*o+e.es[1]*s,e.o[2]+e.eu[2]*o+e.es[2]*s]}function Rm(r,t,e){let{wall_exterior:n,wall_interior:i}=r.settings,o=la(t,n,i),s=Di(t,e),a=s?Li(o,s.id,e):null;return a===null?e:o.pos[a]}function Zn(r,t,e,n,i){let o=[...r.floors].sort((c,d)=>c.elevation-d.elevation),s=c=>{let d=i;for(let p of o)c>=p.elevation-.01&&(d=p);return d},a=[],l=0;for(let c=0;c+1<t.length;c++){let d=t[c],p=t[c+1];if(Math.hypot(p[0]-d[0],p[1]-d[1],p[2]-d[2])<1e-4)continue;let h=[];if(Math.abs(p[1]-d[1])>.01){let f=Math.min(d[1],p[1]),_=Math.max(d[1],p[1]);for(let v of o)v.elevation>f+.01&&v.elevation<_-.01&&h.push(v.elevation);p[1]<d[1]&&h.reverse()}for(let f of[...h,p[1]]){let _=(f-d[1])/(p[1]-d[1]||1),v=Math.abs(p[1]-d[1])>.01?[d[0]+(p[0]-d[0])*_,f,d[2]+(p[2]-d[2])*_]:p,g=s((d[1]+v[1])/2),w=Math.hypot(v[0]-d[0],v[1]-d[1],v[2]-d[2]);w>1e-4&&a.push({floorId:g.id,a:[d[0],d[1]-g.elevation,d[2]],b:[v[0],v[1]-g.elevation,v[2]],dist:l,power:e,kind:n}),l+=w,d=v}}return a}function rh(r,t,e,n,i){let o=[...xt(r),...Ee(r)],s=qt(r,t,o),a=r.floors.find(v=>v.id===n.floorId);if(!s||!a)return[];let[l,c]=Qn(s,t),d=(v,g)=>[s.o[0]+s.eu[0]*v+s.es[0]*g,s.o[1]+s.eu[1]*v+s.es[1]*g,s.o[2]+s.eu[2]*v+s.es[2]*g],p=t.u+l/2,u=a.elevation+ne,h=[],f;if(s.unbounded){let v=d(p,t.v+c/2);f=[v[0],u,v[2]],h.push(f)}else if(s.wall){let v=d(p,t.v);f=[v[0],u,v[2]],h.push(v,f)}else{let v=d(p,t.v),g=Xr(r)??a,w=Math.max(a.elevation+.5,Math.min(v[1]-.25,g.elevation+g.height-.12));f=[v[0],w,v[2]],h.push(v)}let _=Rm(r,a,[f[0],f[2]]);h.push([_[0],f[1],_[1]]),Math.abs(f[1]-u)>.05&&h.push([_[0],u,_[1]]);for(let v of fh(r,a,_,[n.x,n.z]).slice(1))h.push([v[0],u,v[1]]);return h.push([n.x,a.elevation+i,n.z]),Zn(r,h,e,"solar",a)}var gh=[100,150,250],_h="https://www.openstreetmap.org/copyright";function nn(r,t,e){let n=t*Math.PI/180,[i,o]=e;return[r.x+i*Math.cos(n)+o*Math.sin(n),r.z+i*Math.sin(n)-o*Math.cos(n)]}function Tm(r){return([...r.floors].sort((n,i)=>Math.abs(n.elevation)-Math.abs(i.elevation))[0]?.rooms??[]).filter(n=>!n.outdoor&&n.points.length>=3).map(n=>n.points)}function Fm(r,t,e){let n=e[0]-t[0],i=e[1]-t[1],o=n*n+i*i,s=o?Math.max(0,Math.min(1,((r[0]-t[0])*n+(r[1]-t[1])*i)/o)):0;return Math.hypot(r[0]-t[0]-s*n,r[1]-t[1]-s*i)}function zm(r){let t=r.map(n=>n[0]),e=r.map(n=>n[1]);return[(Math.min(...t)+Math.max(...t))/2,(Math.min(...e)+Math.max(...e))/2]}function ha(r){let t=Tm(r).flat();return t.length?zm(t):null}function bh(r,t){let e=[];return r.forEach((n,i)=>{let o=Math.min(...n.map(c=>c[0])),s=Math.min(...n.map(c=>c[1])),a=Math.max(...n.map(c=>c[0])),l=Math.max(...n.map(c=>c[1]));for(let c=Math.floor(o/t)*t+t/2;c<a;c+=t)for(let d=Math.floor(s/t)*t+t/2;d<l;d+=t){let p=[c,d];B(p,n)&&!r.slice(0,i).some(u=>B(p,u))&&e.push(p)}}),e}var os=class{x0;z0;w;h;step;cells;count=0;constructor(t,e,n=.3){let i=t.flat();this.step=e,this.x0=Math.min(...i.map(s=>s[0]))-n-e,this.z0=Math.min(...i.map(s=>s[1]))-n-e,this.w=Math.ceil((Math.max(...i.map(s=>s[0]))+n+e-this.x0)/e),this.h=Math.ceil((Math.max(...i.map(s=>s[1]))+n+e-this.z0)/e),this.cells=new Uint8Array(this.w*this.h);let o=t.flatMap(s=>Om(s));for(let s=0;s<this.w;s++)for(let a=0;a<this.h;a++){let l=[this.x0+(s+.5)*e,this.z0+(a+.5)*e];(t.some(c=>B(l,c))||o.some(([c,d])=>Fm(l,c,d)<n))&&(this.cells[s+a*this.w]=1,this.count++)}}has(t,e){let n=Math.floor((t-this.x0)/this.step),i=Math.floor((e-this.z0)/this.step);return n>=0&&i>=0&&n<this.w&&i<this.h&&this.cells[n+i*this.w]===1}};function ua(r){let t=null,e=30;return r.buildings.forEach((n,i)=>{if(B([0,0],n.p)){t=i,e=-1;return}if(e<0)return;let[o,s]=Tt(n.p),a=Math.hypot(o,s);a<e&&(e=a,t=i)}),t}function Om(r){return r.map((t,e)=>[t,r[(e+1)%r.length]])}function vh(r){let t=[];for(let e of r.floors){for(let n of e.rooms)!n.outdoor&&n.points.length>=3&&t.push(n.points);for(let n of e.outdoor??[])n.type==="pergola"&&n.points.length>=3&&t.push(n.points)}for(let e of r.settings.roof.sections??[])e.dormer||t.push(Ai(e,0));return t}function ti(r,t){let e=vh(t),n=t.settings.north??0,i=`${r.at},${r.x},${r.z},${n},${r.own},${r.hide?.join(".")},${r.show?.join(".")},${r.buildings.length},${JSON.stringify(e)}`;if(ca?.key===i)return new Set(ca.out);let o=new Set;if(typeof r.own=="number"&&o.add(r.own),e.length){let a=new os(e,.5),l=e.flat(),[c,d]=[Math.min(...l.map(h=>h[0]))-1,Math.max(...l.map(h=>h[0]))+1],[p,u]=[Math.min(...l.map(h=>h[1]))-1,Math.max(...l.map(h=>h[1]))+1];r.buildings.forEach((h,f)=>{if(o.has(f))return;let _=h.p.map(g=>nn(r,n,g));if(_.every(([g])=>g<c)||_.every(([g])=>g>d)||_.every(([,g])=>g<p)||_.every(([,g])=>g>u))return;if(e.some(g=>B(Tt(_),g)))return o.add(f);let v=bh([_],.5);v.length&&v.filter(([g,w])=>a.has(g,w)).length>=v.length*.4&&o.add(f)})}for(let s of r.hide??[])o.add(s);for(let s of r.show??[])o.delete(s);return ca={key:i,out:o},new Set(o)}var ca=null;function wh(r,t){let e=vh(t);if(!e.length)return;let n=t.settings.north??0,i=.5,o=new os(e,i),s=null,a=0;return r.buildings.forEach((l,c)=>{let d=l.p.map(f=>nn(r,n,f)),p=bh([d],i),u=p.filter(([f,_])=>o.has(f,_)).length;(e.some(f=>B(Tt(d),f))||p.length&&u>=p.length*.4)&&u>a&&(a=u,s=c)}),s}function Ci(r){return[...r.floors].sort((t,e)=>Math.abs(t.elevation)-Math.abs(e.elevation))[0]?.id}function fa(r,t){let e=r.floors.find(n=>n.id===Ci(r));return!!e&&Math.abs(t.elevation-e.elevation)<.5}function ss(r){let t=r.settings.surroundings,e=typeof t?.own=="number"?t.buildings[t.own]:void 0;return t?.on&&e?e.p.map(n=>nn(t,r.settings.north??0,n)):null}var pa=null;function ma(r){let t=r.settings.surroundings;if(!t?.on)return[];let e=`${Hm(r)},${r.settings.north??0}`;return pa?.key!==e&&(pa={key:e,out:t.buildings.flatMap(n=>n.p.map(i=>nn(t,r.settings.north??0,i)))}),pa.out}function Hm(r){let t=r?.settings.surroundings;return t?.on?`${t.at},${t.x},${t.z},${t.own??""},${t.buildings.length},${t.hide?.join(".")??""},${t.show?.join(".")??""},${t.flat?1:0}${t.roofs?"r":""}`:""}function yh(r,t,e,n){let i=e*Math.PI/180,o=r.x-n[0],s=r.z-n[1],a=((t+e)%360+360)%360;return{north:Math.round(a*10)/10,x:Math.round((n[0]+o*Math.cos(i)-s*Math.sin(i))*100)/100,z:Math.round((n[1]+o*Math.sin(i)+s*Math.cos(i))*100)/100}}var ga;function _a(){let r=new URL("./homeplan3d-osm.js?v=bd8282b25275",new URL(import.meta.url)).href;return ga??=import(r).catch(t=>{throw ga=void 0,t}),ga}var xh=["kitchen_row","kitchen_l","bath","bedroom","living","dining","office","kids","hall"],Lm={kitchen_row:{rows:[{wall:"back",align:"start",items:[{type:"fridge"},{type:"kitchen_tall"},{type:"kitchen",size:[.9,.62,.92]},{type:"sink"},{type:"dishwasher"},{type:"stove"},{type:"kitchen",size:[.6,.62,.92]}]},{wall:"back",align:"start",items:[{type:"kitchen_wall",size:[1.2,.35,.7]}]}],free:[{type:"table",at:[.5,.72],rotation:0,size:[1.2,.8,.75]},{type:"lamp_pendant",at:[.5,.72],rotation:0},{type:"lamp_ceiling",at:[.5,.3],rotation:0}]},kitchen_l:{rows:[{wall:"back",align:"start",items:[{type:"fridge"},{type:"kitchen_tall"},{type:"sink"},{type:"dishwasher"},{type:"kitchen",size:[.6,.62,.92]}]},{wall:"left",align:"end",items:[{type:"stove"},{type:"kitchen",size:[1.2,.62,.92]}]}],free:[{type:"island",at:[.62,.62],rotation:0,size:[1.6,.9,.92]},{type:"bar_stool",at:[.52,.86],rotation:180},{type:"bar_stool",at:[.72,.86],rotation:180},{type:"lamp_ceiling",at:[.5,.35],rotation:0}]},bath:{rows:[{wall:"back",align:"center",items:[{type:"washbasin"}]},{wall:"back",align:"end",items:[{type:"wc"}]},{wall:"front",align:"start",items:[{type:"bathtub"}]},{wall:"left",align:"start",items:[{type:"washer"}]}],free:[{type:"lamp_downlight",at:[.5,.5],rotation:0}]},bedroom:{rows:[{wall:"back",align:"center",items:[{type:"nightstand"},{type:"bed"},{type:"nightstand"}]},{wall:"left",align:"center",items:[{type:"wardrobe",size:[2,.6,2.1]}]},{wall:"front",align:"end",items:[{type:"dresser"}]}],free:[{type:"lamp_ceiling",at:[.5,.55],rotation:0}]},living:{rows:[{wall:"back",align:"center",items:[{type:"tv_board"}]},{wall:"right",align:"start",items:[{type:"shelf"}]}],free:[{type:"sofa",at:[.5,.72],rotation:180},{type:"coffee_table",at:[.5,.52],rotation:0},{type:"rug",at:[.5,.55],rotation:0,size:[2.2,1.6,.01]},{type:"armchair",at:[.14,.5],rotation:270},{type:"lamp_floor",at:[.86,.8],rotation:0},{type:"plant",at:[.9,.12],rotation:0},{type:"lamp_ceiling",at:[.5,.45],rotation:0}]},dining:{rows:[{wall:"back",align:"center",items:[{type:"sideboard"}]}],free:[{type:"table",at:[.5,.55],rotation:0},{type:"chair",at:[.4,.35],rotation:0},{type:"chair",at:[.6,.35],rotation:0},{type:"chair",at:[.4,.75],rotation:180},{type:"chair",at:[.6,.75],rotation:180},{type:"lamp_pendant",at:[.5,.55],rotation:0}]},office:{rows:[{wall:"back",align:"center",items:[{type:"desk"}]},{wall:"left",align:"center",items:[{type:"shelf"},{type:"shelf"}]}],free:[{type:"office_chair",at:[.5,.38],rotation:180},{type:"lamp_ceiling",at:[.5,.55],rotation:0}]},kids:{rows:[{wall:"left",align:"start",items:[{type:"bed",size:[.9,2,.8]}]},{wall:"back",align:"end",items:[{type:"desk",size:[1.2,.6,.75]}]},{wall:"right",align:"end",items:[{type:"shelf"}]}],free:[{type:"rug",at:[.55,.6],rotation:0,size:[1.6,1.2,.01]},{type:"lamp_ceiling",at:[.5,.5],rotation:0}]},hall:{rows:[{wall:"left",align:"start",items:[{type:"coat_rack"}]}],free:[{type:"lamp_downlight",at:[.5,.3],rotation:0},{type:"lamp_downlight",at:[.5,.7],rotation:0}]}},Dm={back:0,right:90,front:180,left:270};function kh(r,t,e){let n=zt(r.points),i=n.x1-n.x0,o=n.z1-n.z0,s=Lm[t],a=[],l=(d,p,u,h,f)=>{let[_,v,g]=f??xe[d];a.push({id:e(),type:d,x:$h(p),z:$h(u),rotation:h,w:_,d:v,h:g,variant:null,entity:null,power:null})},c=.02;for(let d of s.rows){let p=d.items.map(v=>({type:v.type,size:v.size??xe[v.type]})),u=d.wall==="back"||d.wall==="front"?i:o,h=[],f=0;for(let v of p){if(f+v.size[0]>u-.1)break;h.push(v),f+=v.size[0]}let _=d.align==="start"?.05:d.align==="end"?u-f-.05:(u-f)/2;for(let v of h){let[g,w]=v.size,y=_+g/2,x=w/2+c;d.wall==="back"?l(v.type,n.x0+y,n.z0+x,0,v.size):d.wall==="front"?l(v.type,n.x1-y,n.z1-x,180,v.size):d.wall==="right"?l(v.type,n.x1-x,n.z0+y,90,v.size):l(v.type,n.x0+x,n.z1-y,Dm.left,v.size),_+=g}}for(let d of s.free){let[p,u]=d.size??xe[d.type],h=Math.min(n.x1-p/2-.05,Math.max(n.x0+p/2+.05,n.x0+i*d.at[0])),f=Math.min(n.z1-u/2-.05,Math.max(n.z0+u/2+.05,n.z0+o*d.at[1]));l(d.type,h,f,d.rotation,d.size)}return a}var $h=r=>Math.round(r*1e3)/1e3;var De=new Map,ba=new Map,Mh=new Map;function Wi(r){return!!r.module&&(r.module.approved!==!0||!!r.pending)}async function Cm(r,t){return r.callWS({type:"homeplan3d/modules/code",pack_id:t})}async function Wm(r,t){let e=await Cm(r,t.id);if(e.api!==1)return null;let n=URL.createObjectURL(new Blob([e.code],{type:"text/javascript"}));try{let o=(await import(n)).default;if(!o||o.api!==1||typeof o.id!="string")return null;let s=Mh.get(t.id);s&&URL.revokeObjectURL(s),Mh.set(t.id,n);let a={id:t.id,release:e.release,module:o};return De.set(t.id,a),a}catch(i){throw URL.revokeObjectURL(n),i}}async function va(r,t){let e=new Map(t.filter(n=>n.module&&n.module.api===1&&n.module.approved===!0).map(n=>[n.id,n]));for(let[n,i]of De)!i.builtin&&!e.has(n)&&De.delete(n);await Promise.all([...e.values()].map(n=>{let i=De.get(n.id);if(i&&i.release===(n.release??1))return Promise.resolve(i);let o=ba.get(n.id);return o||(o=Wm(r,n).catch(s=>(console.warn(`HomePlan 3D: module ${n.id} did not load`,s),null)).finally(()=>ba.delete(n.id)),ba.set(n.id,o)),o}))}function Sh(r){let t=[];for(let e of De.values())try{t.push(...e.module.help?.(r)??[])}catch{}return t}function Ph(r,t){return Vi(e=>e.areaFields?.(r,t))}function Eh(r,t){return Vi(e=>e.furnitureFields?.(r,t))}function Ih(r,t,e){return Vi(n=>n.roomFields?.(r,t,e))}function Ah(r){return Vi(t=>t.libraryEntries?.(r))}function Rh(r,t){let e=De.get(r);if(!e?.module.settings)return[];try{return e.module.settings(t)??[]}catch(n){return console.warn(`HomePlan 3D: module ${e.id} failed`,n),[]}}function Th(){for(let r of De.values())if(r.module.pipes)return r.module.pipes;return null}function Fh(r){return Vi(t=>t.pages?.(r))}function Vi(r){let t=[];for(let e of De.values())try{t.push(...r(e.module)??[])}catch(n){console.warn(`HomePlan 3D: module ${e.id} failed`,n)}return t}function zh(r,t=1){De.set(r.id,{id:r.id,release:t,module:r,builtin:!0})}var ya=[{id:"line",label:"One run"},{id:"l",label:"L (one corner)"},{id:"u",label:"U (two corners)"}],sn=[{id:"door",label:"Door",tall:!1},{id:"drawers",label:"Drawers",tall:!1},{id:"sink",label:"Sink",tall:!1},{id:"hob",label:"Hob",tall:!1},{id:"oven",label:"Oven",tall:!0},{id:"dishwasher",label:"Dishwasher",tall:!1},{id:"fridge",label:"Fridge",tall:!0},{id:"open",label:"Open shelves",tall:!1}],$a=[{id:"front",label:"Plan finish"},{id:"white",label:"White"},{id:"body",label:"Carcass"},{id:"wood",label:"Wood"},{id:"dark",label:"Dark"},{id:"metal",label:"Metal"}],on={layout:"line",side:1.8,units:[{kind:"door",width:.6},{kind:"sink",width:.6},{kind:"drawers",width:.6},{kind:"hob",width:.6},{kind:"door",width:.6},{kind:"door",width:.6}],island:!1,islandWidth:1.8,depth:.6,height:.9,color:"front"},bt=r=>Math.round(r*1e3)/1e3,ce=(r,t,e)=>Math.min(e,Math.max(t,r)),Oh=1.9,Vm=8.4,Nm=r=>sn.some(t=>t.id===r)?r:"door";function Hh(r){let t=sn.findIndex(e=>e.id===r);return sn[(t+1)%sn.length].id}function In(r){let t={...on,...r??{}},e=(o,s)=>typeof o=="number"&&Number.isFinite(o)?o:s,n=[],i=0;for(let o of Array.isArray(t.units)?t.units:[]){if(n.length>=16)break;let s=bt(ce(e(o?.width,.6),.3,1.2));if(i+s>Vm)break;i+=s,n.push({kind:Nm(o?.kind),width:s})}return n.length||n.push(...on.units.map(o=>({...o}))),{layout:ya.some(o=>o.id===t.layout)?t.layout:"line",side:bt(ce(e(t.side,on.side),.6,6)),units:n,island:!!t.island,islandWidth:bt(ce(e(t.islandWidth,on.islandWidth),.9,3.6)),depth:bt(ce(e(t.depth,on.depth),.45,.75)),height:bt(ce(e(t.height,on.height),.8,1)),color:$a.some(o=>o.id===t.color)?t.color:"front"}}var Bm=.005;function de(r,t,e,n,i,o,s,a){r.push({x:t,z:e,w:n,d:i,y:o,h:s,color:a})}function jm(r,t,e){let n=[],i=sn.find(h=>h.id===t.kind)?.tall??!1,o=i?Oh:r.height,s=r.depth+.02,a=-s/2,l=t.width-Bm;de(n,e,a+(r.depth-.02)/2,l-.004,r.depth-.02,0,o,"body"),i||de(n,e,0,l,s,o-.04,.04,"wood");let c=a+r.depth-.009,d=(h,f,_=r.color)=>{f-h<.02||de(n,e,c,l-.008,.018,h,f-h,_)},p=h=>{de(n,e+Math.min(.12,l/2-.03),a+r.depth+.005,.14,.01,h,.018,"metal")},u=o-.02;if(t.kind==="open")de(n,e,a+.18,l-.02,.018,.3,Math.max(.02,u-.3),"wood"),de(n,e,a+.18,l-.02,.018,.62,Math.max(.02,u-.62),"wood"),de(n,e,a+.18,l-.02,.018,.9,Math.max(.02,u-.9),"wood");else if(t.kind==="drawers"||t.kind==="hob"){let h=i?.12:.1,f=[.24,.34,u-h-.24-.34-.008],_=h;for(let v of f)d(_,_+v),p(_+v-.06),_+=v+.004}else t.kind==="fridge"?(d(.1,1.02),p(.94),d(1.03,u),p(1.1)):t.kind==="oven"?(d(.1,u),de(n,e,c,l-.12,.026,1.02,.5,"dark"),p(1.6)):t.kind==="dishwasher"?(d(.1,u),de(n,e,c,l-.05,.022,u-.09,.06,"dark"),p(u-.05)):(d(.1,u),p(u-.08));return t.kind==="sink"&&(de(n,e,.02,Math.min(l-.16,.46),Math.min(s-.2,.4),o-.002,.006,"metal"),de(n,e,a+r.depth-.06,.03,.03,o,.16,"metal")),t.kind==="hob"&&de(n,e,.01,Math.min(l-.08,.56),Math.min(s-.08,.48),o,.006,"dark"),n}function wa(r){let t=[],n=-r.units.reduce((i,o)=>i+o.width,0)/2;for(let i of r.units)t.push(...jm(r,i,n+i.width/2)),n+=i.width;return t}function rs(r,t,e,n,i,o){let s=i*Math.PI/2,a=Math.round(Math.cos(s)),l=Math.round(Math.sin(s));for(let c of t){let d=c.x*a+c.z*l,p=-c.x*l+c.z*a,u=i%2?c.d:c.w,h=i%2?c.w:c.d;r.push({x:e+d,z:n+p,w:u,d:h,y:c.y,h:Math.min(c.h,o),color:c.color})}}function Km(r){let t=Math.max(1,Math.round(r/.6)),e=r/t;return Array.from({length:t},(n,i)=>({kind:i%3===1?"drawers":"door",width:e}))}function as(r,t,e,n){let i={units:t,depth:r.depth,height:r.height,color:r.color},o=wa(i),s=t.reduce((f,_)=>f+_.width,0),a=r.depth+.02,l=Math.max(r.height,...t.map(f=>sn.find(_=>_.id===f.kind)?.tall?Oh:r.height)),c=[];if(e==="line")return rs(c,o,0,0,0,l),{W:s+.02,D:a,H:l,parts:c};let d=e==="u"?2:1,p=s+d*a+.02,u=a+n;rs(c,o,0,u/2-a/2,0,l);let h={...i,units:Km(n)};return rs(c,wa(h),-p/2+a/2,u/2-a-n/2,1,l),d===2&&rs(c,wa(h),p/2-a/2,u/2-a-n/2,3,l),{W:p,D:u,H:l,parts:c}}function Lh(r,t,e,n){let i=[];for(let o of r){let s=ce(o.w,.001,t),a=ce(o.d,.001,e),l=ce(o.h,.001,n),c=ce(o.x,-t/2+s/2,t/2-s/2),d=ce(o.z,-e/2+a/2,e/2-a/2),p=ce(o.y,0,n-.001),u=bt(p/n),h=Math.max(.001,bt(ce((p+l)/n,0,1)-u));i.push({shape:"box",x:bt(c/t),z:bt(d/e),w:bt(s/t),d:bt(a/e),y:u,h,color:o.color})}return i}function Ni(r){let t=In(r),e=as(t,t.units,t.layout,t.side);return[bt(e.W),bt(e.D),bt(e.H)]}function Dh(r){let t=In(r),e=Math.max(1,Math.round(t.islandWidth/.6)),n=Array.from({length:e},(o,s)=>({kind:s%2?"drawers":"door",width:t.islandWidth/e})),i=as(t,n,"line",0);return[bt(i.W),bt(i.D),bt(i.H)]}function ls(r,t="kitchen",e="Kitchen"){let n=In(r),i=as(n,n.units,n.layout,n.side);return{id:t,name:{en:e},size:[bt(i.W),bt(i.D),bt(i.H)],mount:"floor",fixed_size:!0,parts:Lh(i.parts,i.W,i.D,i.H)}}function Ch(r,t="kitchen-island",e="Island"){let n=In(r),i=Math.max(1,Math.round(n.islandWidth/.6)),o=Array.from({length:i},(a,l)=>({kind:l%2?"drawers":"door",width:n.islandWidth/i})),s=as(n,o,"line",0);return{id:t,name:{en:e},size:[bt(s.W),bt(s.D),bt(s.H)],mount:"floor",fixed_size:!0,parts:Lh(s.parts,s.W,s.D,s.H)}}var Bi=[{id:"straight",label:"Straight"},{id:"l_landing",label:"L with landing"},{id:"l_winders",label:"L with winders"},{id:"u_landing",label:"U with landing"},{id:"u_winders",label:"U with winders"},{id:"space_saving",label:"Space-saving"},{id:"spiral",label:"Spiral"}],An={shape:"straight",height:2.8,width:.9,steps:16,tread:.26,turn:"left",rail:!0},J=r=>Math.round(r*1e3)/1e3,Lt=(r,t,e)=>Math.min(e,Math.max(t,r));function ji(r){let t={...An,...r??{}},e=(n,i)=>typeof n=="number"&&Number.isFinite(n)?n:i;return{shape:Bi.some(n=>n.id===t.shape)?t.shape:"straight",height:J(Lt(e(t.height,An.height),1.8,4.5)),width:J(Lt(e(t.width,An.width),.6,1.6)),steps:Math.round(Lt(e(t.steps,An.steps),3,26)),tread:J(Lt(e(t.tread,An.tread),.18,.34)),turn:t.turn==="right"?"right":"left",rail:!!t.rail}}var Um=.004,Rn=.035,ds=.06,Dt=.9,Wh=.042,cs=.042;function ps(r,t,e,n,i,o,s,a){r.push({shape:"box",x:t,z:e,w:n,d:i,y:o,h:s,color:a})}function ei(r,t,e,n,i,o){ps(r,t,e,n,i,0,o,"body");let s=Math.min(Rn,o);ps(r,t,e,n,Math.max(.02,i-Um),o-s,s,"wood")}function an(r,t,e,n,i){let o=i-n;o<.08||r.push({shape:"cyl",x:t,z:e,w:Wh,d:Wh,y:n,h:o,color:"metal"})}function hs(r,t,e,n,i,o,s){let a=Math.abs(n-e);if(a<.05)return;let l=(e+n)/2,c=(e-l)/a,d=(n-l)/a,p=Lt(i,.02,s-.03),u=Lt(o,.02,s-.03),h=Math.min(cs,s-p-.005,s-u-.005);h<.012||r.push({shape:"poly",axis:"x",x:t,z:l,w:cs,d:a,y:0,h:s,color:"metal",pts:[[J(c),J(p/s-.5)],[J(c),J((p+h)/s-.5)],[J(d),J((u+h)/s-.5)],[J(d),J(u/s-.5)]]})}function Gm(r,t,e,n,i,o,s){let a=Math.abs(n-e);if(a<.05)return;let l=(e+n)/2,c=(e-l)/a,d=(n-l)/a,p=Lt(i,.02,s-.03),u=Lt(o,.02,s-.03),h=Math.min(cs,s-p-.005,s-u-.005);h<.012||r.push({shape:"poly",axis:"z",x:l,z:t,w:a,d:cs,y:0,h:s,color:"metal",pts:[[J(c),J(p/s-.5)],[J(c),J((p+h)/s-.5)],[J(d),J((u+h)/s-.5)],[J(d),J(u/s-.5)]]})}var rn=(r,t,e,n)=>[[J(r),J(t)],[J(e),J(t)],[J(e),J(n)],[J(r),J(n)]];function qm(r){let t=r.steps,e=r.height,n=r.width,i=t*r.tread,o=e/t,s=[];for(let a=0;a<t;a++)ei(s,0,i/2-(a+.5)*r.tread,n,r.tread,(a+1)*o);if(r.rail){hs(s,n/2-.06,i/2,-i/2,o+Dt,e-.02,e);for(let a=1;a<t;a+=4)an(s,n/2-.06,i/2-(a+.5)*r.tread,(a+1)*o,Math.min(e,(a+1)*o+Dt))}return{W:n,D:i,H:e,parts:s,holes:[rn(-n/2,-i/2,n/2,i/2)]}}function Ym(r){let t=r.steps,e=r.height,n=r.width,i=t*r.tread*.86,o=e/t,s=[];for(let a=0;a<t;a++){let l=(a%2?1:-1)*(n/4);ei(s,l,i/2-(a+.5)*(i/t),n/2,i/t,(a+1)*o)}if(r.rail)for(let a=1;a<t;a+=3){let l=i/2-(a+.5)*(i/t);an(s,n/2-.05,l,(a+1)*o,Math.min(e,(a+1)*o+Dt)),an(s,-n/2+.05,l,(a+1)*o,Math.min(e,(a+1)*o+Dt))}return{W:n,D:i,H:e,parts:s,holes:[rn(-n/2,-i/2,n/2,i/2)]}}var Qm=[[[.5,.5],[-.5,.5],[-.5,0]],[[.5,.5],[-.5,0],[-.5,-.5]],[[.5,.5],[-.5,-.5],[.5,-.5]]];function Nh(r,t,e,n,i,o){ps(r,t,e,n,i,Math.max(0,o-.08),.08,"body"),ps(r,t,e,n,i,Math.max(0,o-Rn),Rn,"wood")}function Jm(r){let t=r.shape==="l_winders",e=t?3:1,n=Math.max(r.steps,e+2),i=Math.floor((n-e)/2),o=n-e-i,s=r.width+Math.max(1,o)*r.tread,a=Math.max(1,i)*r.tread,l=r.width+a,c=r.height,d=c/n,p=[],u=-s/2+r.width/2;for(let g=0;g<i;g++)ei(p,u,l/2-(g+.5)*r.tread,r.width,r.tread,(g+1)*d);let h=-s/2+r.width/2,f=-l/2+r.width/2;t?Qm.forEach((g,w)=>{let y=(i+1+w)*d,x=g.map(([M,I])=>[M,I]);p.push({shape:"poly",axis:"y",x:h,z:f,w:r.width,d:r.width,y:Math.max(0,y-ds),h:Math.min(ds,y),color:"body",pts:x}),p.push({shape:"poly",axis:"y",x:h,z:f,w:r.width,d:r.width,y:Math.max(0,y-Rn),h:Math.min(Rn,y),color:"wood",pts:x.map(([M,I])=>[M,I])})}):Nh(p,h,f,r.width,r.width,(i+1)*d);let _=-s/2+r.width;for(let g=0;g<o;g++)ei(p,_+(g+.5)*r.tread,f,r.tread,r.width,(i+e+g+1)*d);if(r.rail){hs(p,-s/2+.06,l/2,-l/2+r.width,d+Dt,(i+1)*d+Dt,c),Gm(p,-l/2+.06,-s/2+r.width,s/2,(i+e+1)*d+Dt,c-.02,c);for(let g=1;g<i;g+=4)an(p,-s/2+.06,l/2-(g+.5)*r.tread,(g+1)*d,Math.min(c,(g+1)*d+Dt));for(let g=1;g<o;g+=4){let w=_+(g+.5)*r.tread;an(p,w,-l/2+.06,(i+e+g+1)*d,Math.min(c,(i+e+g+1)*d+Dt))}}let v=[rn(-s/2,-l/2,u+r.width/2,-l/2+r.width),rn(u-r.width/2,-l/2+r.width,u+r.width/2,l/2),rn(u+r.width/2,-l/2,s/2,-l/2+r.width)];return{W:s,D:l,H:c,parts:p,holes:v}}var Vh=[[[0,.5],[-.5,.5],[-.5,0]],[[0,.5],[-.5,0],[-.5,-.5]],[[0,.5],[-.5,-.5],[-.25,-.5]],[[0,.5],[-.25,-.5],[.25,-.5]],[[0,.5],[.25,-.5],[.5,-.5]],[[0,.5],[.5,-.5],[.5,0]],[[0,.5],[.5,0],[.5,.5]]];function Xm(r){let t=r.shape==="u_winders",e=t?Vh.length:1,n=Math.max(r.steps,e+2),i=Math.floor((n-e)/2),o=n-e-i,s=Math.max(1,i)*r.tread,a=Math.max(1,o)*r.tread,l=Math.max(s,a),c=2*r.width,d=r.width+l,p=r.height,u=p/n,h=[],f=-d/2+r.width+s;for(let g=0;g<i;g++)ei(h,-r.width/2,f-(g+.5)*r.tread,r.width,r.tread,(g+1)*u);let _=-d/2+r.width/2;t?Vh.forEach((g,w)=>{let y=(i+1+w)*u,x=g.map(([M,I])=>[M,I]);h.push({shape:"poly",axis:"y",x:0,z:_,w:c,d:r.width,y:Math.max(0,y-ds),h:Math.min(ds,y),color:"body",pts:x}),h.push({shape:"poly",axis:"y",x:0,z:_,w:c,d:r.width,y:Math.max(0,y-Rn),h:Math.min(Rn,y),color:"wood",pts:x.map(([M,I])=>[M,I])})}):Nh(h,0,_,c,r.width,(i+1)*u);for(let g=0;g<o;g++)ei(h,r.width/2,-d/2+r.width+(g+.5)*r.tread,r.width,r.tread,(i+e+g+1)*u);if(r.rail){hs(h,-c/2+.06,f,-d/2+r.width,u+Dt,(i+1)*u+Dt,p),hs(h,c/2-.06,-d/2+r.width+a,-d/2+r.width,(i+e+o)*u+Dt,(i+e+1)*u+Dt,p);for(let g=1;g<i;g+=4)an(h,-c/2+.06,f-(g+.5)*r.tread,(g+1)*u,Math.min(p,(g+1)*u+Dt));for(let g=1;g<o;g+=4){let w=(i+e+g+1)*u;an(h,c/2-.06,-d/2+r.width+(g+.5)*r.tread,w,Math.min(p,w+Dt))}}let v=[rn(-c/2,-d/2,c/2,-d/2+r.width),rn(-c/2,f,0,d/2),rn(0,-d/2+r.width,c/2,-d/2+r.width+a)];return{W:c,D:d,H:p,parts:h,holes:v}}function Zm(r){let t=r.steps,e=r.height,n=Lt(r.width+.5,1.2,1.8),i=n,o=n,s=n/2,a=.11,l=e/t,c=[];c.push({shape:"cyl",x:0,z:0,w:.2,d:.2,y:0,h:e,color:"metal"});let d=(u,h)=>{let f=h*Math.PI/180;return[u*Math.cos(f)/n,-u*Math.sin(f)/n]};for(let u=0;u<t;u++){let h=90+u*360/t,f=h+360/t,_=(h+f)/2,v=(u+1)*l,g=[d(a,h),d(a,f),d(s,f),d(s,_),d(s,h)];if(c.push({shape:"poly",axis:"y",x:0,z:0,w:1,d:1,y:Math.max(0,v-.05),h:Math.min(.05,v),color:"wood",pts:g.map(([w,y])=>[J(w),J(y)])}),r.rail&&u%2===0&&u>0){let[w,y]=d(s-.05,h);an(c,w*n,y*n,v,Math.min(e,v+Dt))}}let p=[];for(let u=0;u<12;u++){let h=(-90+u*30)*(Math.PI/180);p.push([J(s*Math.cos(h)),J(s*Math.sin(h))])}return{W:i,D:o,H:e,parts:c,holes:[p]}}function tg(r){for(let t of r.parts)t.x=-t.x,t.rot&&(t.rot=-t.rot),t.pts&&(t.pts=t.pts.map(([e,n])=>[-e,n]).reverse());for(let t of r.holes){for(let e of t)e[0]=-e[0];t.reverse()}}function Bh(r){let t;switch(r.shape){case"space_saving":t=Ym(r);break;case"spiral":t=Zm(r);break;case"l_landing":case"l_winders":t=Jm(r);break;case"u_landing":case"u_winders":t=Xm(r);break;default:t=qm(r)}return r.turn==="right"&&(r.shape==="l_landing"||r.shape==="l_winders"||r.shape==="u_landing"||r.shape==="u_winders")&&tg(t),t}function eg(r,t){let e=Lt(r.w,.001,t.W),n=Lt(r.d,.001,t.D),i=Lt(r.x,-t.W/2+e/2,t.W/2-e/2),o=Lt(r.z,-t.D/2+n/2,t.D/2-n/2),s=Lt(r.y,0,t.H-.001),a=Lt(r.h,.001,t.H-s);if(a<.001||e<.001||n<.001)return null;let l=J(s/t.H),c=Math.max(.001,J(Lt((s+a)/t.H,0,1)-l)),d={shape:r.shape,x:J(i/t.W),z:J(o/t.D),w:J(e/t.W),d:J(n/t.D),y:l,h:c,color:r.color};return r.axis&&(d.axis=r.axis),r.pts&&(d.pts=r.pts.map(([p,u])=>[J(p),J(u)])),r.rot&&(d.rot=J(r.rot)),d}function us(r){let t=Bh(ji(r));return[J(t.W),J(t.D),J(t.H)]}function fs(r,t="stair",e="Stair"){let n=ji(r),i=Bh(n),o=[];for(let a of i.parts){let l=eg(a,i);l&&o.push(l)}let s=n.shape==="spiral"?[{shape:"circle",x:0,z:0,r:.49}]:[{shape:"line",x1:-.4,z1:.4,x2:.4,z2:-.4,strong:!0}];return{id:t,name:{en:e},size:[J(i.W),J(i.D),J(i.H)],mount:"floor",hole:!0,fixed_size:!0,parts:o,holes:i.holes.map(a=>a.map(([l,c])=>[J(l),J(c)])),symbol:s}}var ms="homeplan3d.workshop",ni="stair",ii="kitchen",xa="kitchen-island";function ie(r){let t=r?.settings?.mods?.[ms]??null;return{stair:ji(t?.stair??An),kitchen:In(t?.kitchen??on)}}function ln(r){return`pack:plan:${r}`}function Kh(r,t,e){r.updateBuilding?.(n=>{let i={...n.settings.mods??{}};i[ms]={stair:t.stair,kitchen:t.kitchen};let o={...n.settings.items??{}};for(let s of e)o[s.id]=s;n.settings.mods=i,n.settings.items=o;for(let s of e){let a=ln(s.id);for(let l of n.floors)for(let c of l.furniture)c.type===a&&(c.w=s.size[0],c.d=s.size[1],c.h=s.size[2])}}),r.refresh?.()}var jh=new WeakSet;function dn(r){let t=[fs(r.stair,ni,"Stair"),ls(r.kitchen,ii,"Kitchen")];return r.kitchen.island&&t.push(Ch(r.kitchen,xa,"Kitchen island")),t}function cn(r,t){let e=r.building();if(!e||!r.canEdit?.())return;let n=ie(e);n.stair=ji({...n.stair,...t}),Kh(r,n,dn(n))}function Yt(r,t){let e=r.building();if(!e||!r.canEdit?.())return;let n=ie(e);n.kitchen=In({...n.kitchen,...t}),Kh(r,n,dn(n))}function oi(r,t){let e=r.building();if(!e||!r.canEdit?.())return;let n=e.settings.items??{},i=t.filter(o=>!n[o.id]);!i.length||jh.has(e)||(jh.add(e),r.updateBuilding?.(o=>{let s={...o.settings.items??{}};for(let a of i)s[a.id]=a;o.settings.items=s}))}function ka(r,t,e,n){!r.building()||!r.canEdit?.()||!t.length||(async()=>{let o=await r.pickSpot?.(e);if(!o)return;let s=[];r.updateBuilding?.(a=>{let l=a.floors.find(c=>c.id===o.floorId);if(l)for(let c of t){let d=r.newId?.("furniture")??`furniture-${Date.now()}`,p={id:d,type:c.type,x:o.x+(c.dx??0),z:o.z+(c.dz??0),rotation:0,w:c.size[0],d:c.size[1],h:c.size[2],variant:null,...n?{group:n}:{}};l.furniture.push(p),s.push(d)}}),s.length&&r.select?.(s[0])})()}function Uh(r,t,e,n){ka(r,[{type:t,size:e}],"Tap a spot to place the workshop furniture.",n)}var ng=r=>Math.round(r*10)/10;function Gh(r){let t=r.building(),e=ie(t);oi(r,dn(e));let n=r.building();n&&pn("editor",n.settings.items);let[i]=Ni(e.kitchen),o=e.kitchen.layout==="line"?"one run":e.kitchen.layout==="l"?"L":"U",s=e.kitchen;return{label:`Kitchen, ${o}, ${ng(i)} m`,kind:"kitchen",picture:ln(ii),note:"Workshop",revision:`${s.layout}:${s.side}:${s.units.map(a=>`${a.kind}${a.width}`).join(",")}:${s.island}:${s.islandWidth}:${s.depth}:${s.height}:${s.color}`,onTap:()=>{let a=ie(r.building()).kitchen;oi(r,dn(ie(r.building())));let l=Ni(a),c=Dh(a),d=[{type:ln(ii),size:l}];a.island&&d.push({type:ln(xa),size:c,dz:-(l[1]/2+c[1]/2+1)});let p=r.newId?.("group")??void 0;ka(r,d,"Tap a spot to place the workshop kitchen.",p)}}}var ig="homeplan3d.workshop/kitchen",Ma=r=>String(Math.round(r*100)/100),og={door:"Door",drawers:"Drawers",sink:"Sink",hob:"Hob",oven:"Oven",dishwasher:"Dishwasher",fridge:"Fridge",open:"Open"},qh={front:"#d8d2c6",white:"#f2f0ea",body:"#b9b2a6",wood:"#a97c50",dark:"#3a3f44",metal:"#9aa3a8"},sg=r=>sn.find(t=>t.id===r)?.tall??!1;function Sa(r,t,e){return r.map((n,i)=>i===t?{...n,...e}:n)}function Yh(r,t,e){let n=document.createElement("button");return n.type="button",n.textContent=r,n.title=t,n.style.cssText="width:18px;height:18px;padding:0;font-size:11px;line-height:1;cursor:pointer",n.addEventListener("click",e),n}function rg(r,t,e){let n=document.createElement("div");n.style.cssText="display:flex;flex-direction:column;gap:8px;padding:2px 0";let i=document.createElement("div");if(i.style.cssText="display:flex;gap:3px;align-items:flex-end;min-height:136px;overflow-x:auto;padding:2px;border-bottom:2px solid var(--fp3d-line,#c9c5bd)",t.forEach((a,l)=>{let c=document.createElement("div");c.style.cssText="display:flex;flex-direction:column;align-items:center;gap:2px;flex:0 0 auto";let d=document.createElement("button");d.type="button",d.title="Tap to change the unit";let p=Math.max(26,Math.round(a.width*64)),u=sg(a.kind)?126:58;d.style.cssText=`width:${p}px;height:${u}px;border:1px solid #8b857b;border-radius:3px;font-size:10px;line-height:1.1;cursor:pointer;padding:1px;color:#222;background:${qh[e]??qh.front}`,d.textContent=og[a.kind],d.addEventListener("click",()=>Yt(r,{units:Sa(t,l,{kind:Hh(a.kind)})}));let h=document.createElement("div");h.style.cssText="display:flex;gap:1px",h.append(Yh("\u2212","Narrower",()=>Yt(r,{units:Sa(t,l,{width:Math.round((a.width-.1)*100)/100})})),Yh("+","Wider",()=>Yt(r,{units:Sa(t,l,{width:Math.round((a.width+.1)*100)/100})}))),c.append(d,h),i.append(c)}),!t.length){let a=document.createElement("span");a.textContent="No units yet: add one below.",i.append(a)}let o=document.createElement("div");o.style.cssText="display:flex;gap:6px;flex-wrap:wrap";let s=(a,l)=>{let c=document.createElement("button");return c.type="button",c.className="fp3d-btn",c.textContent=a,c.addEventListener("click",l),c};return o.append(s("Add unit",()=>Yt(r,{units:[...t,{kind:"door",width:.6}]})),s("Duplicate last",()=>t.length?Yt(r,{units:[...t,{...t[t.length-1]}]}):void 0),s("Remove last",()=>t.length?Yt(r,{units:t.slice(0,-1)}):void 0)),n.append(i,o),n}function Qh(r){let t=r.building(),e=ie(t).kitchen,n=e.units.map(a=>({...a})),[i,o]=Ni(e),s=[{kind:"select",label:"Layout",value:e.layout,options:ya.map(a=>({id:a.id,label:a.label})),set:a=>Yt(r,{layout:a})},{kind:"number",label:"Side run (m)",value:e.side,step:.1,min:.6,max:6,set:a=>a!==null&&Yt(r,{side:a})},{kind:"number",label:"Carcass depth (m)",value:e.depth,step:.05,min:.45,max:.75,set:a=>a!==null&&Yt(r,{depth:a})},{kind:"number",label:"Worktop height (m)",value:e.height,step:.01,min:.8,max:1,set:a=>a!==null&&Yt(r,{height:a})},{kind:"select",label:"Fronts",value:e.color,options:$a.map(a=>({id:a.id,label:a.label})),set:a=>Yt(r,{color:a})},{kind:"check",label:"Island",value:e.island,set:a=>Yt(r,{island:a})}];return e.island&&s.push({kind:"number",label:"Island width (m)",value:e.islandWidth,step:.1,min:.9,max:3.6,set:a=>a!==null&&Yt(r,{islandWidth:a})}),s.push({kind:"text",text:"Tap a front to change the unit; the buttons under it make it narrower or wider."},{kind:"custom",key:"homeplan3d.workshop/elevation",mount:a=>a?.replaceChildren(rg(r,n,e.color))},{kind:"text",text:`${Ma(i)} \xD7 ${Ma(o)} m, ${n.length} units${e.island?`, island ${Ma(e.islandWidth)} m`:""}.`}),{id:ig,title:"Kitchen",fields:s,preview:ls(e,ii,"Kitchen")}}var ag=r=>Math.round(r*10)/10;function Jh(r){let t=r.building(),e=ie(t);oi(r,dn(e));let n=r.building();n&&pn("editor",n.settings.items);let i=Bi.find(s=>s.id===e.stair.shape)?.label??"Straight",o=us(e.stair);return{label:`${i} stair, ${ag(e.stair.height)} m`,kind:"stairs",picture:ln(ni),note:"Workshop",revision:`${e.stair.shape}:${e.stair.height}:${e.stair.width}:${e.stair.steps}:${e.stair.tread}:${e.stair.turn}:${e.stair.rail}`,onTap:()=>{oi(r,dn(ie(r.building()))),Uh(r,ln(ni),o)}}}var lg="homeplan3d.workshop/stair",Pa=(r,t=2)=>String(Math.round(r*10**t)/10**t),dg=r=>r.startsWith("l_")||r.startsWith("u_");function Xh(r){let t=r.building(),e=ie(t).stair,[n,i]=us(e),o=[{kind:"select",label:"Shape",value:e.shape,options:Bi.map(s=>({id:s.id,label:s.label})),set:s=>cn(r,{shape:s})},{kind:"number",label:"Floor to floor (m)",value:e.height,step:.01,min:1.8,max:4.5,set:s=>s!==null&&cn(r,{height:s})},{kind:"number",label:"Flight width (m)",value:e.width,step:.05,min:.6,max:1.6,set:s=>s!==null&&cn(r,{width:s})},{kind:"number",label:"Steps",value:e.steps,step:1,min:3,max:26,set:s=>s!==null&&cn(r,{steps:Math.round(s)})},{kind:"number",label:"Going of one step (m)",value:e.tread,step:.01,min:.18,max:.34,set:s=>s!==null&&cn(r,{tread:s})}];return dg(e.shape)&&o.push({kind:"select",label:"Turns",value:e.turn,options:[{id:"left",label:"Left"},{id:"right",label:"Right"}],set:s=>cn(r,{turn:s==="right"?"right":"left"})}),o.push({kind:"check",label:"Handrail",value:e.rail,set:s=>cn(r,{rail:s})},{kind:"text",text:`${Pa(n)} \xD7 ${Pa(i)} m, ${e.steps} steps of ${Pa(e.height/e.steps,3)} m rise.`}),{id:lg,title:"Stairs",fields:o,preview:fs(e,ni,"Stair")}}var pg={api:1,id:ms,pages:r=>[Xh(r),Qh(r)],libraryEntries:r=>[Jh(r),Gh(r)]};zh(pg);function hg(r){return{a:r.a,b:r.b,u:r.u,n:r.n,length:r.length,rightward:!0}}var Ea={walls(r,t,e){let n=r.floors.find(o=>o.id===t),i=n?.rooms.find(o=>o.id===e);return!n||!i||i.points.length<3?[]:i.points.map((o,s)=>{let a=qe(i,s),l=Se(n,i.id,a.a,a.b),c=[...Ye(a,n,i).map(d=>[d.s0,d.s1]),...Kn(a,n).filter(d=>d.y0<.05).map(d=>[d.s0,d.s1])];return{roomId:i.id,edge:s,a:a.a,b:a.b,u:a.u,n:a.n,length:a.length,shared:l,thickness:l?r.settings.wall_interior:r.settings.wall_exterior,taken:c}})},onWall(r,t,e){return me(hg(r),t,e)},freeSpot(r,t,e=.1){let n=o=>o>=e&&o+t<=r.length-e&&!r.taken.some(([s,a])=>o<a+.05&&o+t>s-.05),i=r.length/2-t/2;for(let o=0;o<=r.length;o+=.05){if(n(i-o))return Math.round((i-o)*100)/100;if(n(i+o))return Math.round((i+o)*100)/100}return null},nodeAt(r,t,e){let n=r.floors.find(a=>a.id===t),i=n?.outdoor.find(a=>a.id===e);if(!n||!i)return()=>null;let o=pt(r,n,i),s=i.pool??{};return a=>{let{kind:l,id:c,port:d}=dt(a),p=l==="joint"?(s.joints??[]).find(h=>h.id===c):void 0;if(p)return Je(p,d);let u=l==="port"?(s.ports??[]).find(h=>h.id===c):void 0;return u?o(a)??{x:u.x,y:.02,z:u.z}:o(a)}},connect(r,t,e,n,i,o){let s=r.floors.find(l=>l.id===t),a=s?.outdoor.find(l=>l.id===e);return!s||!a?{pipes:[],joints:[]}:qn({...n,floorId:t},Ea.nodeAt(r,t,e),a.pool?.joints??[],i,o)}};var ug=new Set(["smoke","gas","carbon_monoxide","heat","moisture","safety","sound","problem"]);function Ia(r){return!r.look_of&&/camera|doorbell/.test(r.type)}function Zh(r,t,e,n){for(let s of r)s!==t&&(s.placements=s.placements.filter(a=>a.entity_id!==n)),s.furniture=s.furniture.filter(a=>a.id===e||a.look_of!==n);let i=t.furniture.find(s=>s.id===e);if(!i)return;Object.assign(i,{entity:"none",look_of:n});let o=t.placements.find(s=>s.entity_id===n);o?Object.assign(o,{x:i.x,z:i.z,rotation:i.rotation}):t.placements.push({entity_id:n,x:i.x,z:i.z,y:null,rotation:i.rotation})}function tu(r,t){let n=Wn(t.type)&&(!he(t.type)||Ji(t.type)),i=Kt(t.type),o=Ia(t);return s=>o&&s.startsWith("camera.")||(i?/^(light|switch|input_boolean)\./.test(s):n?/^(media_player|switch|input_boolean|light)\./.test(s)||Ve(t.type)==="screen"&&s.startsWith("cover."):t.type==="awning"?s.startsWith("cover."):Ve(t.type)==="curtain"?/^(cover|switch|input_boolean)\./.test(s):t.type==="radiator"||t.type==="ac_unit"?s.startsWith("climate."):ye(t.type)?s.startsWith("vacuum."):/^(switch|media_player|fan|input_boolean|climate|vacuum|cover)\./.test(s)||hl(t.type)&&s.startsWith("water_heater.")||pl(t.type)&&/^(binary_sensor|sensor)\./.test(s)||pd(r.states[s])||s.startsWith("binary_sensor.")&&(t.type.endsWith("smoke_detector")||ug.has(String(r.states[s]?.attributes.device_class??""))))}var Aa=.8,eu=.3;function fg(r,t){return t.rooms.some(e=>e.points.length>=3)?Ri(t.rooms,t.walls??[],r.settings.wall_exterior,r.settings.wall_interior):null}function mg(r,t){if(r.settings.terrain?.earth===!1||t.elevation>.3)return!1;let e=fg(r,t);return!!e&&e.some(([n,i])=>Fs(n,i)-t.elevation>-.15)}function gg(r,t,e){let n=null;for(let i of r.floors)if(!(i.elevation>.3))for(let o of i.outdoor??[]){if(o.points.length<3||o.type==="pool"||o.type==="balcony"||Ne(o.type)||!B(e,o.points))continue;let s=i.elevation+Rs(i,o,e[0],e[1])-t.elevation;n=n===null?s:Math.max(n,s)}return n}function _g(r,t,e,n,i,o){if(!e||!mg(r,t))return!1;let s=Fs(i[0],i[1])-t.elevation;return o&&(s=Math.max(s,gg(r,t,[i[0]+o[0]*eu,i[1]+o[1]*eu])??-1/0)),n<Math.min(t.height,s)-.05}function nu(r,t,e){if(e.type!=="window")return!1;let n=Ge(e,t.rooms,t.walls??[]);if(!n)return!1;let i=Ot(t.rooms,{exterior:r.settings.wall_exterior,interior:r.settings.wall_interior},t.walls??[]).walls,o=ki(i,e,n);if(!o)return!1;let{wall:s,s:a}=o,l=Math.hypot(s.b[0]-s.a[0],s.b[1]-s.a[1]),c=l>1e-9?[(s.b[0]-s.a[0])/l,(s.b[1]-s.a[1])/l]:[1,0],d=Math.min(Math.min(t.height,s.height??t.height)-.02,e.sill+e.height),p=Math.max(0,Math.min(e.sill,d-.1)),u=[c[1],-c[0]],h=[s.a[0]+c[0]*a+u[0]*s.right,s.a[1]+c[1]*a+u[1]*s.right];return _g(r,t,s.exterior,p,h,u)}var Ft=wt`
  :host {
    --fp3d-bg: #070b14;
    --fp3d-bg2: #0d1424;
    --fp3d-chrome: rgba(14, 21, 38, 0.86);
    --fp3d-chrome-solid: #0f1729;
    --fp3d-line: rgba(120, 170, 255, 0.16);
    --fp3d-text: #e6eefc;
    --fp3d-muted: #8a9bb8;
    --fp3d-accent: #37e0ff;
    --fp3d-accent-text: #041018;
    --fp3d-soft: #5b7cff;
    --fp3d-warm: #ffb547;
    --fp3d-danger: #ff6b8b;
    --fp3d-shadow: 0 8px 30px rgba(0, 0, 0, 0.5);
    --fp3d-font: "Figtree", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
    --fp3d-title-font: "Bricolage Grotesque", "Figtree", system-ui, sans-serif;
    color-scheme: dark;
    font-family: var(--fp3d-font);
    color: var(--fp3d-text);
  }
`,Qt=wt`
  .fp3d-seg {
    display: inline-flex;
    padding: 3px;
    gap: 2px;
    border-radius: 999px;
    background: var(--fp3d-chrome);
    box-shadow: var(--fp3d-shadow);
  }
  .fp3d-seg button,
  .fp3d-chip {
    font: inherit;
    font-weight: 500;
    border: none;
    background: none;
    color: var(--fp3d-muted);
    padding: 7px 13px;
    border-radius: 999px;
    cursor: pointer;
    white-space: nowrap;
    min-height: 34px;
  }
  .fp3d-seg button[aria-pressed="true"],
  .fp3d-chip[aria-pressed="true"] {
    background: var(--fp3d-accent);
    color: var(--fp3d-accent-text);
  }
  .fp3d-seg button:disabled {
    opacity: 0.4;
    cursor: default;
  }
  .fp3d-chip {
    background: var(--fp3d-chrome);
    color: var(--fp3d-text);
    box-shadow: var(--fp3d-shadow);
  }
  button:focus-visible,
  input:focus-visible,
  select:focus-visible {
    outline: 2px solid var(--fp3d-accent);
    outline-offset: 2px;
  }
  .fp3d-btn {
    font: inherit;
    font-weight: 600;
    border: 1px solid var(--fp3d-line);
    background: rgba(55, 224, 255, 0.06);
    color: var(--fp3d-text);
    border-radius: 10px;
    padding: 7px 12px;
    cursor: pointer;
    min-height: 34px;
  }
  .fp3d-btn:hover {
    border-color: var(--fp3d-accent);
  }
  .fp3d-btn.fp3d-danger {
    color: var(--fp3d-danger);
  }
  .fp3d-btn.fp3d-primary {
    background: var(--fp3d-accent);
    color: var(--fp3d-accent-text);
    border-color: transparent;
  }
  .fp3d-field {
    display: grid;
    gap: 4px;
    font-size: 12px;
    color: var(--fp3d-muted);
  }
  .fp3d-field input,
  .fp3d-field select {
    font: inherit;
    font-size: 14px;
    color: var(--fp3d-text);
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid var(--fp3d-line);
    border-radius: 8px;
    padding: 7px 9px;
    min-width: 0;
  }
  .fp3d-field input[type="range"] {
    padding: 0;
    accent-color: var(--fp3d-accent);
  }
  /* a colour picker shows its colour as a full swatch, not a line inside the text field's padding */
  .fp3d-field input[type="color"] {
    padding: 3px;
    height: 36px;
    width: 100%;
    cursor: pointer;
  }
  .fp3d-field select option,
  select option {
    /* the opened list keeps the dark look (else light text on the browser's white list) */
    background: var(--fp3d-chrome-solid);
    color: var(--fp3d-text);
  }
  /* the group titles of an opened list (the styles): dark too, else a white bar with light text */
  .fp3d-field select optgroup,
  select optgroup {
    background: var(--fp3d-chrome-solid);
    color: var(--fp3d-accent);
    font-style: normal;
    font-weight: 700;
  }
  /* a list to edit line by line (a module's sentences): ✕ per line, a field to add one */
  .fp3d-lines {
    display: grid;
    gap: 4px;
    font-size: 12px;
    color: var(--fp3d-muted);
  }
  .fp3d-lines-row {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 4px 4px 4px 9px;
    border: 1px solid var(--fp3d-line);
    border-radius: 8px;
    font-size: 14px;
    color: var(--fp3d-text);
  }
  .fp3d-lines-row span {
    flex: 1;
    min-width: 0;
    overflow-wrap: anywhere;
  }
  .fp3d-lines-row button {
    border: 0;
    background: none;
    color: var(--fp3d-muted);
    font: inherit;
    cursor: pointer;
    padding: 2px 8px;
    border-radius: 6px;
  }
  .fp3d-lines-row button:hover:not(:disabled) {
    color: var(--fp3d-danger);
  }
  .fp3d-lines-add {
    display: flex;
    gap: 6px;
  }
  .fp3d-lines-add input {
    flex: 1;
    min-width: 0;
    font: inherit;
    font-size: 14px;
    color: var(--fp3d-text);
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid var(--fp3d-line);
    border-radius: 8px;
    padding: 7px 9px;
  }
  /* fingers need 40 px */
  @media (pointer: coarse) {
    .fp3d-seg button,
    .fp3d-chip,
    .fp3d-btn {
      min-height: 40px;
    }
  }
`;var iu=40,Ra=class extends ft{static properties={options:{attribute:!1},fixed:{attribute:!1},value:{attribute:!1},disabled:{type:Boolean},placeholder:{attribute:!1},_query:{state:!0},_open:{state:!0},_cursor:{state:!0}};blurTimer;constructor(){super(),this.options=[],this.fixed=[],this.value=null,this.disabled=!1,this.placeholder="",this._query="",this._open=!1,this._cursor=0}get current(){return[...this.fixed,...this.options].find(t=>t.id===this.value)}get hits(){let t=this._query.trim().toLowerCase(),e=t.split(/\s+/).filter(Boolean),n=s=>{let a=`${s.label} ${s.id}`.toLowerCase();return e.every(l=>a.includes(l))},i=this.fixed.filter(s=>!t||n(s)),o=t?this.options.filter(n):this.options;return[...i,...o.slice(0,iu)]}get leftOut(){let t=this._query.trim().toLowerCase(),e=t.split(/\s+/).filter(Boolean),n=t?this.options.filter(i=>e.every(o=>`${i.label} ${i.id}`.toLowerCase().includes(o))).length:this.options.length;return Math.max(0,n-iu)}choose(t){this.value=t,this._query="",this._open=!1,this.dispatchEvent(new CustomEvent("change",{detail:{value:t},bubbles:!0,composed:!0}))}onKey(t){let e=this.hits;t.key==="ArrowDown"?(this._open=!0,this._cursor=Math.min(e.length-1,this._cursor+1),t.preventDefault()):t.key==="ArrowUp"?(this._cursor=Math.max(0,this._cursor-1),t.preventDefault()):t.key==="Enter"?(this._open&&e[this._cursor]&&this.choose(e[this._cursor].id),t.preventDefault()):t.key==="Escape"&&(this._open=!1,this._query="")}render(){let t=this.current,e=this._open?this.hits:[];return m`<div class="wrap">
      <input
        type="text"
        role="combobox"
        aria-expanded=${this._open}
        ?disabled=${this.disabled}
        placeholder=${t?t.label:this.placeholder}
        .value=${this._open?this._query:t?.label??""}
        @focus=${()=>{clearTimeout(this.blurTimer),this._open=!0,this._query="",this._cursor=0}}
        @blur=${()=>{this.blurTimer=setTimeout(()=>this._open=!1,150)}}
        @input=${n=>{this._query=n.target.value,this._cursor=0,this._open=!0}}
        @keydown=${this.onKey}
      />
      ${this._open?m`<ul class="list" role="listbox">
            ${e.length?b:m`<li class="empty">–</li>`}
            ${e.map((n,i)=>m`<li
                role="option"
                aria-selected=${n.id===this.value}
                class="${i===this._cursor?"cursor":""} ${n.id===this.value?"chosen":""}"
                @mousedown=${o=>o.preventDefault()}
                @click=${()=>this.choose(n.id)}
              >
                <span>${n.label}</span>${n.id.includes(".")?m`<small>${n.id}</small>`:b}
              </li>`)}
            ${this.leftOut>0?m`<li class="empty">… +${this.leftOut} · ${this.placeholder}</li>`:b}
          </ul>`:b}
    </div>`}static styles=[Ft,wt`
      :host {
        display: block;
        position: relative;
      }
      input {
        width: 100%;
        box-sizing: border-box;
        font: inherit;
        color: var(--fp3d-text);
        background: var(--fp3d-chrome-solid);
        border: 1px solid var(--fp3d-line);
        border-radius: 10px;
        padding: 8px 10px;
      }
      input::placeholder {
        color: var(--fp3d-text);
        opacity: 0.9;
      }
      input:focus::placeholder {
        color: var(--fp3d-muted);
      }
      input:focus {
        outline: 2px solid var(--fp3d-accent);
        outline-offset: -1px;
      }
      .list {
        position: absolute;
        left: 0;
        right: 0;
        top: calc(100% + 4px);
        z-index: 20;
        margin: 0;
        padding: 4px;
        list-style: none;
        max-height: 280px;
        overflow-y: auto;
        background: var(--fp3d-chrome-solid);
        border: 1px solid var(--fp3d-line);
        border-radius: 10px;
        box-shadow: var(--fp3d-shadow);
      }
      li {
        display: flex;
        flex-direction: column;
        gap: 1px;
        padding: 6px 8px;
        border-radius: 6px;
        cursor: pointer;
        font-size: 13.5px;
      }
      li small {
        color: var(--fp3d-muted);
        font-size: 11px;
      }
      li.cursor,
      li:hover {
        background: color-mix(in srgb, var(--fp3d-accent) 18%, transparent);
      }
      li.chosen {
        color: var(--fp3d-accent);
      }
      li.empty {
        color: var(--fp3d-muted);
        cursor: default;
      }
    `]};customElements.get("fp3d-entity-picker")||customElements.define("fp3d-entity-picker",Ra);function ou(r,t,e){let n=r.find(s=>s.id===t);if(!n)return;n.name=e;let i=r.filter(s=>s!==n).flatMap(s=>[s.id,...s.aliases??[]]),o=Ki(e,i);if(o!==n.id){let s=[...n.aliases??[],n.id].filter((a,l,c)=>a!==o&&c.indexOf(a)===l);n.id=o,n.aliases=s}return n}function Nt(r){return r.live===!1&&r.draft?r.draft:r.config}function gs(r,t){r.live!==!1?(r.config=t,delete r.draft):JSON.stringify(t)===JSON.stringify(r.config)?delete r.draft:r.draft=t}function Ta(r){r.draft&&(r.config=r.draft),delete r.draft}function Fa(r,t){t?(Ta(r),delete r.live):r.live=!1}function Ki(r,t){let e=r.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"").slice(0,40)||"template",n=e;for(let i=2;t.includes(n);i++)n=`${e}_${i}`;return n}var Ae=r=>r?.icon||"\u{1F3E0}";function Re(r,t,e){return t.find(i=>i.id===e)?.name||(e===ut?vt(r,"plan_main"):"?")}var za=class extends ft{static properties={hass:{attribute:!1},plans:{attribute:!1},current:{attribute:!1},admin:{type:Boolean},alerts:{attribute:!1},site:{type:Boolean},hasSite:{type:Boolean},_open:{state:!0}};constructor(){super(),this.plans=[],this.current=ut,this.admin=!1,this.alerts=null,this.site=!1,this.hasSite=!1,this._open=!1}t(t,e){return vt(this.hass,t,e)}fire(t,e={}){this._open=!1,this.dispatchEvent(new CustomEvent(t,{detail:e,bubbles:!0,composed:!0}))}close=t=>{t.composedPath().includes(this)||(this._open=!1)};connectedCallback(){super.connectedCallback(),document.addEventListener("pointerdown",this.close)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("pointerdown",this.close)}render(){let t=this.plans.find(n=>n.id===this.current),e=[...this.alerts??new Map].filter(([n,i])=>n!==this.current&&i>0).reduce((n,[,i])=>n+i,0);return m`<button
        class="fp3d-pp-btn"
        aria-haspopup="listbox"
        aria-expanded=${this._open}
        title=${this.t("plan_pick")}
        @click=${()=>this._open=!this._open}
      >
        <span class="fp3d-pp-icon">${this.site?"\u{1F3D8}":Ae(t)}</span>
        <span class="fp3d-pp-name">${this.site?this.t("plan_site"):Re(this.hass,this.plans,this.current)}</span>
        ${e?m`<span class="fp3d-pp-alert" title=${this.t("plan_alerts_elsewhere",{n:e})}>${e}</span>`:b}
        <span class="fp3d-pp-caret">▾</span>
      </button>
      ${this._open?m`<div class="fp3d-pp-menu" role="listbox">
            ${this.plans.map(n=>m`<button role="option" aria-selected=${!this.site&&n.id===this.current} @click=${()=>this.fire("plan-pick",{plan:n.id})}>
                <span class="fp3d-pp-icon">${Ae(n)}</span>
                <span class="fp3d-pp-name">${Re(this.hass,this.plans,n.id)}</span>
                ${this.alerts?.get(n.id)?m`<span class="fp3d-pp-alert">${this.alerts.get(n.id)}</span>`:b}
                <span class="fp3d-pp-size">${this.t(n.rooms===1?"floor_rooms_one":"floor_rooms",{n:n.rooms})}</span>
              </button>`)}
            ${this.hasSite?m`<button role="option" aria-selected=${this.site} @click=${()=>this.fire("plan-site")}>
                  <span class="fp3d-pp-icon">🏘</span><span class="fp3d-pp-name">${this.t("plan_site")}</span>
                </button>`:b}
            ${this.plans.length>1?m`<button class="fp3d-pp-extra" @click=${()=>this.fire("plan-overview")}>▦ ${this.t("plan_all")}</button>`:b}
            ${this.admin?m`<hr />
                  <button class="fp3d-pp-extra" @click=${()=>this.fire("plan-new")}>＋ ${this.t("plan_new")}</button>
                  <button class="fp3d-pp-extra" @click=${()=>this.fire("plan-manage")}>⚙ ${this.t("plan_manage")}</button>`:b}
          </div>`:b}`}static styles=[Ft,Qt,wt`
      :host {
        position: relative;
        display: inline-block;
        min-width: 0;
      }
      .fp3d-pp-btn {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        max-width: 260px;
        min-height: 36px;
        padding: 4px 10px;
        border: 1px solid var(--fp3d-line);
        border-radius: 10px;
        background: transparent;
        color: var(--fp3d-text);
        font: inherit;
        font-weight: 600;
        cursor: pointer;
      }
      .fp3d-pp-btn:hover,
      .fp3d-pp-btn[aria-expanded="true"] {
        border-color: var(--fp3d-accent);
      }
      .fp3d-pp-name {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .fp3d-pp-caret {
        color: var(--fp3d-muted);
        font-size: 11px;
      }
      .fp3d-pp-alert {
        min-width: 18px;
        padding: 0 5px;
        border-radius: 9px;
        background: var(--fp3d-alert, #ff4d6d);
        color: #fff;
        font-size: 11.5px;
        font-weight: 700;
        line-height: 18px;
        text-align: center;
      }
      .fp3d-pp-menu {
        position: absolute;
        z-index: 20;
        top: calc(100% + 6px);
        left: 0;
        display: grid;
        min-width: 240px;
        max-width: min(340px, 90vw);
        max-height: 60vh;
        overflow: auto;
        padding: 6px;
        border: 1px solid var(--fp3d-line);
        border-radius: 12px;
        background: var(--fp3d-chrome-solid);
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
      }
      .fp3d-pp-menu button {
        display: flex;
        align-items: center;
        gap: 8px;
        min-height: 40px;
        padding: 6px 10px;
        border: 0;
        border-radius: 8px;
        background: transparent;
        color: var(--fp3d-text);
        font: inherit;
        text-align: left;
        cursor: pointer;
      }
      .fp3d-pp-menu button:hover,
      .fp3d-pp-menu button[aria-selected="true"] {
        background: color-mix(in srgb, var(--fp3d-accent) 16%, transparent);
      }
      .fp3d-pp-menu .fp3d-pp-name {
        flex: 1;
      }
      .fp3d-pp-size {
        color: var(--fp3d-muted);
        font-size: 12px;
        white-space: nowrap;
      }
      .fp3d-pp-extra {
        color: var(--fp3d-muted) !important;
      }
      hr {
        width: 100%;
        margin: 4px 0;
        border: 0;
        border-top: 1px solid var(--fp3d-line);
      }
    `]};customElements.get("fp3d-plan-picker")||customElements.define("fp3d-plan-picker",za);var bg=new URL(import.meta.url),vg=new URL("./homeplan3d-3d.js?v=dc22ef176d7a",bg).href,su;function Ui(){return su??=import(vg),su}var ru=(r,t,e)=>{let n=new Map;for(let i=t;i<=e;i++)n.set(r[i],i);return n},au=yn(class extends je{constructor(r){if(super(r),r.type!==Nn.CHILD)throw Error("repeat() can only be used in text expressions")}dt(r,t,e){let n;e===void 0?e=t:t!==void 0&&(n=t);let i=[],o=[],s=0;for(let a of r)i[s]=n?n(a,s):s,o[s]=e(a,s),s++;return{values:o,keys:i}}render(r,t,e){return this.dt(r,t,e).values}update(r,[t,e,n]){let i=Gd(r),{values:o,keys:s}=this.dt(t,e,n);if(!Array.isArray(i))return this.ut=s,o;let a=this.ut??=[],l=[],c,d,p=0,u=i.length-1,h=0,f=o.length-1;for(;p<=u&&h<=f;)if(i[p]===null)p++;else if(i[u]===null)u--;else if(a[p]===s[h])l[h]=Ke(i[p],o[h]),p++,h++;else if(a[u]===s[f])l[f]=Ke(i[u],o[f]),u--,f--;else if(a[p]===s[f])l[f]=Ke(i[p],o[f]),Bn(r,l[f+1],i[p]),p++,f--;else if(a[u]===s[h])l[h]=Ke(i[u],o[h]),Bn(r,i[p],i[u]),u--,h++;else if(c===void 0&&(c=ru(s,h,f),d=ru(a,p,u)),c.has(a[p]))if(c.has(a[u])){let _=d.get(s[h]),v=_!==void 0?i[_]:null;if(v===null){let g=Bn(r,i[p]);Ke(g,o[h]),l[h]=g}else l[h]=Ke(v,o[h]),Bn(r,i[p],v),i[_]=null;h++}else To(i[u]),u--;else To(i[p]),p++;for(;h<=f;){let _=Bn(r,l[f+1]);Ke(_,o[h]),l[h++]=_}for(;p<=u;){let _=i[p++];_!==null&&To(_)}return this.ut=s,Ud(r,l),fe}});var Oa=["mine","sofa","seating","table","storage","bed","kitchen","appliance","bath","lamp","media","office","tech","heating","energy","household","deco","plant","outdoor","kids","sport","pets","vehicle","stairs","architecture"],Ha=["living","dining","kitchen","bedroom","kids","bath","office","hall","utility","garage","garden","hobby"],hu={lamp_ceiling:["lamp",[]],lamp_downlight:["lamp",[]],lamp_spot:["lamp",[]],lamp_panel:["lamp",[]],lamp_pendant:["lamp",[]],lamp_fan:["lamp",[]],lamp_floor:["lamp",["living","bedroom","office"]],lamp_uplight:["lamp",["living","bedroom","office"]],lamp_table:["lamp",["living","bedroom","office"]],lamp_wall:["lamp",[]],led_strip:["lamp",[]],lamp_bollard:["lamp",["garden"]],lamp_garden:["lamp",["garden"]],radiator:["heating",[]],ac_unit:["heating",[]],sofa:["sofa",["living"]],sofa_l:["sofa",["living"]],sofa_u:["sofa",["living"]],armchair:["seating",["living","bedroom","office"]],stool:["seating",["living","bath","kids"]],coffee_table:["table",["living"]],tv_board:["media",["living","bedroom"]],tv_wall:["media",["living","bedroom"]],sideboard:["storage",["living","dining","hall"]],shelf:["storage",["living","office","kids","utility","garage"]],plant:["plant",[]],rug:["deco",["living","bedroom","kids","hall"]],table:["table",["dining","kitchen","living"]],table_round:["table",["dining","kitchen","living"]],chair:["seating",["dining","kitchen","living"]],bench:["seating",["dining","kitchen","hall","garden"]],corner_bench:["seating",["dining","kitchen"]],bar_stool:["seating",["kitchen","dining"]],kitchen:["kitchen",["kitchen"]],kitchen_wall:["kitchen",["kitchen"]],kitchen_tall:["kitchen",["kitchen"]],island:["kitchen",["kitchen"]],worktop:["kitchen",["kitchen","utility","garage"]],sink:["kitchen",["kitchen","utility"]],stove:["appliance",["kitchen"]],dishwasher:["appliance",["kitchen"]],fridge:["appliance",["kitchen","utility"]],fridge_smart:["appliance",["kitchen"]],bed:["bed",["bedroom","kids"]],bunk_bed:["bed",["kids","bedroom"]],nightstand:["storage",["bedroom","kids"]],wardrobe:["storage",["bedroom","kids","hall"]],dresser:["storage",["bedroom","kids","hall"]],bathtub:["bath",["bath"]],shower:["bath",["bath"]],wc:["bath",["bath"]],washbasin:["bath",["bath"]],washer:["appliance",["bath","utility"]],dryer:["appliance",["bath","utility"]],desk:["office",["office","kids","bedroom"]],office_chair:["office",["office","kids"]],tall_cabinet:["storage",["office","hall","utility","bath"]],coat_rack:["household",["hall"]],stairs:["stairs",["hall","living"]],stairs_u:["stairs",["hall","living"]],stairwell:["stairs",["hall","living"]],robot_vacuum:["appliance",[]],inverter:["energy",["utility","garage"]],home_battery:["energy",["utility","garage"]],wallbox:["energy",["garage"]],meter:["energy",["utility","garage"]],grid_point:["energy",["utility"]],pool_pump:["outdoor",["utility","garage","garden"]],pool_filter:["outdoor",["utility","garage","garden"]],pool_heat_pump:["outdoor",["garden","utility"]],pool_dosing:["outdoor",["utility","garage"]],pool_valve:["outdoor",["utility","garage"]],parking:["vehicle",["garage"]],awning:["outdoor",["garden"]],waste_bin:["household",["garden","garage","utility"]],mailbox:["household",["garden","hall"]],neon_sign:["deco",["living","hobby","kids","bedroom"]],wall_switch:["tech",[]],wall_socket:["tech",[]],wifi_ap:["tech",[]],water_heater:["heating",["utility","bath","garage"]]};function uu(r=[]){let t=new Set(Object.values(ro).flat());for(let e of r)t.add(e);return[...t].filter(e=>e in hu)}var wg={living:["living"],kitchen:["kitchen"],bedroom:["bedroom"],bath:["bath"],kids:["kids"],office:["office"],garage:["garage"],garden:["garden"],utility:["utility"],cinema:["living","hobby"],fitness:["hobby"],hobby:["hobby","living","office"],workshop:["garage","utility"],stairs:["hall"],vehicles:["garage"],pets:[],smarthome:[],architecture:[],fun_halloween:[],fun_winter:[],fun_pets:[]},yg=[[/\b(van|estate|suv|compact car|sedan|coup|cabrio|convertible|city ev|minibus|transporter|panel van|pickup|campervan|motorhome|caravan|trailer|motorcycle|electric car|e-bike|bike stand|bike holder|bike rack)\b/,"vehicle",["garage"]],[/\b(cat|dog|pet|pets|litter|hamster|rabbit|bird cage|aquarium|terrarium|bowls|scratch|animal|cage)\b/,"pets",[]],[/\b(stairs?|stair|winder|landing|railing|spiral|space-saver|outdoor steps)\b/,"stairs",["hall"]],[/\b(treadmill|power rack|rower|rowing|spin bike|dumbbell|punching|yoga|elliptical|cross trainer|gym|wall bars|fitness|smart trainer|kettlebell|massage chair|water cooler|exercise)\b/,"sport",["hobby"]],[/\b(kids|loft bed|teepee|tipi|play kitchen|play mat|play tower|toy|toys|rocking horse|cuddle|cosy corner|ball pit|house bed|baby|crib|cot|changing table|children)\b/,"kids",["kids"]],[/\b(lamp|lamps|lantern|torch|lights|spotlight|downlight|pendant|light cove|led niche|light pillar|ceiling panel|wall light|workshop light|under-cabinet light|night light|star projector|star ceiling|garden spots|up and down|candelabra)\b/,"lamp",null],[/\b(herb garden|tree|shrub|brush|plant|plants|monstera|flower|pots|pampas)\b/,"plant",null],[/\b(tv|television|projector|projection screen|screen|speaker|subwoofer|soundbar|receiver|turntable|record shelf|game console|hi-fi|cinema seat|cinema|acoustic|bass trap|smart display|media wall|arcade|monitor|sim racing|piano)\b/,"media",null],[/\b(fridge|freezer|oven|hob|cooker|dishwasher|microwave|coffee|kettle|toaster|mixer|hood|washer|washing machine|dryer|vacuum|ironing|wine|range|popcorn)\b/,"appliance",null],[/\b(wallbox|home battery|inverter|solar|balcony|fuse box|meter cabinet|grid)\b/,"energy",null],[/\b(heat pump|boiler|buffer tank|manifold|ventilation|radiator|fan|air purifier|humidifier|dehumidifier|thermostat|water softener|water pump|hot water|patio heater|fireplace|wood stove|chimney|stove)\b/,"heating",null],[/\b(server|network|nas|router|access point|wi-fi|printer|filament|siren|smoke detector|camera|baby monitor|phone booth|smart home|sensor|leak|switch|socket|compressor|door opener|alarm clock|clock)\b/,"tech",null],[/\b(hot tub|outdoor|garden|patio|pergola|parasol|grill|greenhouse|raised bed|shed|trampoline|sprinkler|irrigation|rain barrel|rotary|awning|mower|fire bowl|hammock|lounger)\b/,"outdoor",["garden"]],[/\b(base unit|drawer unit|sink unit|wall unit|corner base|corner wall|pantry|kitchen|island|breakfast bar|spice rack|trolley|worktop|sink)\b/,"kitchen",["kitchen"]],[/\b(bathtub|tub|shower|toilet|wc|bidet|bathroom|washbasin|basin|sauna|whirlpool)\b/,"bath",["bath"]],[/\b(bed|beds|boxspring|box-spring|futon|canopy)\b/,"bed",["bedroom"]],[/\b(wardrobe|closet|clothes|dresser|chest of|nightstand|bedside)\b/,"storage",["bedroom"]],[/\b(desk|office|whiteboard|filing|file cabinet)\b/,"office",["office"]],[/\b(sofa|chesterfield|chaise|recamier|recamiere|lounge set)\b/,"sofa",["living"]],[/\b(table|tables|workbench|vanity)\b/,"table",null],[/\b(armchair|chair|chairs|stool|stools|bench|recliner|bean bag|pouf|seat|rocking)\b/,"seating",null],[/\b(waste|bin|mailbox|drying rack|basket|coat|laundry|hooks)\b/,"household",null],[/\b(shelf|shelves|cabinet|sideboard|lowboard|highboard|vitrine|display cabinet|cube|rack|bookcase|tool wall|shoe|console table)\b/,"storage",null],[/\b(column|beam|beams|partition|sliding wall|divider|podium|platform|gallery|curtain|niche|built-in)\b/,"architecture",[]],[/\b(rug|vase|picture|painting|mirror|pumpkin|cobweb|garland|gravestone|grave|skeleton|cauldron|ghost|broom|candle|deco)\b/,"deco",null]],$g=/\b(mirror|towel|laundry|washer|cabinet|shelf|plant|fan|rain shower)\b/;function xg(r){return`${r.id.replace(/_/g," ")} ${r.name.en??""}`.toLowerCase()}function kg(r,t){let e=t.group&&Oa.includes(t.group)?t.group:null,n=t.room?.filter(a=>Ha.includes(a)),i=r.replace(/^mastershort\./,""),o=wg[i]??[];if(e)return{kind:e,rooms:n??o};let s=xg(t);if(i==="bath"&&$g.test(s)&&!/\b(washing machine cabinet|fan)\b/.test(s))return{kind:"bath",rooms:n??["bath"]};for(let[a,l,c]of yg)if(a.test(s))return{kind:l,rooms:n??(c&&c.length?[...new Set([...c,...o])]:o)};return{kind:"deco",rooms:n??o}}function fu(r){let t=r.toLowerCase(),e=[[/kids|child|teen|nursery|playroom/,"kids"],[/bedroom|guest room|guest loft|dressing room|flat/,"bedroom"],[/living|lounge|gallery|sitting room/,"living"],[/dining/,"dining"],[/kitchen/,"kitchen"],[/\bbath\b|bathroom|wc|toilet|guest|shower/,"bath"],[/office|study/,"office"],[/hall|corridor|entrance|cloakroom|walk/,"hall"],[/utility|laundry|basement|cellar|storage|pantry|heating|workshop/,"utility"],[/garage|carport/,"garage"],[/garden|terrace|balcony|yard|patio|driveway/,"garden"],[/fitness|gym|sport|hobby|cinema|home theater|play|party|bar\b|sauna/,"hobby"]];for(let[n,i]of e)if(n.test(t))return i;return null}var Mg=/\s*\(?\b\d+(?:[.,]\d+)?\s*(?:[×x]\s*\d+(?:[.,]\d+)?)*\s*(?:cm|m|l|″|"|-seater|-door|-drawer|-piece|seats|parts)?\)?/gi;function Sg(r){let t=r.replace(Mg," ").replace(/\s+with\s*$/i,"").replace(/\s{2,}/g," ").replace(/^[\s,–-]+|[\s,–-]+$/g,"").trim();return t?t[0].toUpperCase()+t.slice(1):r}function lu(r){let t=[...r.matchAll(/\d+(?:[.,]\d+)?(?:\s*[×x]\s*\d+(?:[.,]\d+)?)*/g)].map(n=>n[0].replace(/\s*[×x]\s*/g," \xD7 "));if(t.length)return t.join(" \xB7 ");let e=r.match(/\b(left|right)\b/i);return e?e[1].toLowerCase():null}function Pg(r){return/\bleft\b/i.test(r)?"left":/\bright\b/i.test(r)?"right":null}function Eg(r){return r.replace(/\b(left|right)\b/i,t=>{let n={left:"right",right:"left"}[t.toLowerCase()]??t;return t[0]===t[0].toUpperCase()?n[0].toUpperCase()+n.slice(1):n})}function Ig(r){if(r.family)return r.family;let t=r.id.match(/^(.*?)_(\d+(?:x\d+)?|left|right)$/);return t?t[1]:null}var du=new Set(["garden"]),cu={mine:"my own workshop",sofa:"sofa couch",seating:"chair stool bench seat",table:"table",storage:"cabinet shelf dresser wardrobe",bed:"bed",kitchen:"kitchen",appliance:"appliance",bath:"bath",lamp:"lamp light",media:"tv speaker audio",office:"desk office",tech:"tech smart home sensor",heating:"heating climate",energy:"solar energy power",household:"household",deco:"deco decoration",plant:"plant tree",outdoor:"garden outdoor",kids:"kids",sport:"fitness sport",pets:"pet",vehicle:"car vehicle",stairs:"stairs railing",architecture:"architecture"};function mu(r){let t=[];for(let n of r.basics){let i=hu[n];if(!i)continue;let[o,s]=i,a=r.basicName(n);t.push({type:n,key:n,label:a,search:`${a} ${r.basicNameEn(n)} ${n.replace(/_/g," ")} ${r.kindName(o)} ${cu[o]}`,kind:o,rooms:s,electric:hn(n),light:ao.has(n),outdoor:s.length>0&&s.every(l=>du.has(l)),size:r.size(n),pack:null,packLabel:null,packRelease:0,family:null,variant:null})}for(let n of r.packs){if(!n.items.length)continue;let i=Wt(n,r.language);for(let o of n.items){let{kind:s,rooms:a}=kg(n.id,o),l=Te(n.id,o.id),c=$e(o,r.language);t.push({type:l,key:l,label:c,search:`${Object.values(o.name).join(" ")} ${o.id.replace(/_/g," ")} ${i} ${Wt(n,"en")} ${r.kindName(s)} ${cu[s]} ${(o.tags??[]).join(" ")}`,kind:s,rooms:a,electric:!!o.electric||!!o.light,live:jo(o),light:!!o.light,outdoor:a.length>0&&a.every(d=>du.has(d)),size:o.size,pack:n.id,packLabel:i,packRelease:n.release??1,family:Ig(o),variant:o.variant?o.variant[r.language.split("-")[0]]??o.variant.en??Object.values(o.variant)[0]??null:lu(c)})}}let e=new Map(t.map(n=>[n.type,n]));for(let n of[...t]){if(!Pg(n.label)||n.mirror)continue;let o=n.type.replace(/(_|\b)(left|right)(?=$|[_\s)])/i,(a,l,c)=>l+({left:"right",right:"left"}[c.toLowerCase()]??c));if(o!==n.type&&e.has(o))continue;let s=Eg(n.label);t.push({...n,key:`${n.type}#m`,mirror:!0,label:s,search:`${n.search} ${s}`,family:n.family??n.type,variant:lu(s)}),n.family||(n.family=n.type)}return t}function pu(r){return r.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"")}function gu(r,t){let e=pu(t.query).split(/\s+/).filter(Boolean);return r.filter(n=>{if(t.room&&n.rooms.length&&!n.rooms.includes(t.room)||t.electric&&!n.electric||t.light&&!n.light||t.outdoor&&!n.outdoor||t.live&&!n.live)return!1;if(!e.length)return!0;let i=pu(n.search);return e.every(o=>i.includes(o))})}function _u(r,t){let e=r.filter(s=>s.kind===t),n=new Map;for(let s of e){if(!s.family)continue;let a=`${s.pack??"basic"}:${s.family}`;n.set(a,[...n.get(a)??[],s])}let i=[],o=new Set;for(let s of e){if(o.has(s.key))continue;let a=s.family?`${s.pack??"basic"}:${s.family}`:null,l=a?n.get(a):void 0;if(a&&l&&l.length>1){for(let d of l)o.add(d.key);let c=[...new Set(l.flatMap(d=>d.rooms))];i.push({key:a,label:Sg(s.label),kind:t,rooms:c,entries:l})}else o.add(s.key),i.push({key:s.key,label:s.label,kind:t,rooms:s.rooms,entries:[s]})}return i}function La(r,t){let[e,n]=r,i=o=>Math.round(o*100);return e>=10||n>=10?`${Math.round(e*10)/10} \xD7 ${Math.round(n*10)/10} m`:`${i(e)} \xD7 ${i(n)} cm`}var Ag="homeplan3d-thumbs",Gi="thumbs",Da=new Map,_s=null;function bu(){return _s||(_s=new Promise(r=>{try{if(typeof indexedDB>"u")return r(null);let t=indexedDB.open(Ag,1);t.onupgradeneeded=()=>t.result.createObjectStore(Gi),t.onsuccess=()=>r(t.result),t.onerror=()=>r(null),t.onblocked=()=>r(null)}catch{r(null)}}),_s)}async function Rg(r){let t=await bu();return t?new Promise(e=>{try{let n=t.transaction(Gi,"readonly").objectStore(Gi).get(r);n.onsuccess=()=>e(typeof n.result=="string"?n.result:null),n.onerror=()=>e(null)}catch{e(null)}}):null}async function Tg(r,t){let e=await bu();if(e)try{e.transaction(Gi,"readwrite").objectStore(Gi).put(t,r)}catch{}}async function vu(r,t){let e=Da.get(r);if(e)return e;let n=await Rg(r);if(n)return Da.set(r,n),n;let i=await t();return i&&(Da.set(r,i),Tg(r,i)),i}var Fg=10,wu=24,zg=96,yu="homeplan3d.lib.open",$u="homeplan3d.lib.fav",xu="homeplan3d.lib.recent";function Ca(r,t){try{let e=localStorage.getItem(r);return e?JSON.parse(e):t}catch{return t}}function Wa(r,t){try{localStorage.setItem(r,JSON.stringify(t))}catch{}}var Va=class extends ft{static properties={entries:{attribute:!1},language:{attribute:!1},roomHint:{attribute:!1},admin:{type:Boolean},lite:{type:Boolean},t:{attribute:!1},thumb:{attribute:!1},_query:{state:!0},_room:{state:!0},_electric:{state:!0},_light:{state:!0},_outdoor:{state:!0},_live:{state:!0},_open:{state:!0},_fav:{state:!0},_recent:{state:!0},_thumbs:{state:!0},_shown:{state:!0},_limits:{state:!0}};roomTouched=!1;observer=null;observed=new WeakSet;wanted=new Set;drawing=0;queue=[];constructor(){super(),this.entries=[],this.language="en",this.roomHint=null,this.admin=!0,this.lite=(navigator.hardwareConcurrency??4)<=2||(navigator.deviceMemory??4)<=2,this.t=t=>t,this.thumb=null,this._query="",this._room=null,this._electric=!1,this._light=!1,this._outdoor=!1,this._live=!1,this._open=new Set(Ca(yu,["sofa","lamp"])),this._fav=Ca($u,[]),this._recent=Ca(xu,[]),this._thumbs=new Map,this._shown=new Map,this._limits=new Map}x(t,e={}){let n=re(this.language,t);for(let[i,o]of Object.entries(e))n=n.replace(`{${i}}`,o);return n}willUpdate(t){if(t.has("roomHint")&&!this.roomTouched&&(this._room=this.roomHint),t.has("entries")){let e=new Set(this.entries.map(n=>n.key));this._fav=this._fav.filter(n=>e.has(n)),this._recent=this._recent.filter(n=>e.has(n)),this.queue=[]}}disconnectedCallback(){super.disconnectedCallback(),this.observer?.disconnect(),this.observer=null}updated(){if(this.lite||!this.thumb)return;this.observer??=new IntersectionObserver(n=>{for(let i of n){if(!i.isIntersecting)continue;let o=this.byKey.get(i.target.dataset.key??"");o&&this.want(o)}},{root:null,rootMargin:"200px"});let t=this.byKey,e=window.innerHeight+200;for(let n of this.renderRoot.querySelectorAll(".fp3d-lc-pic[data-key]")){this.observed.has(n)||(this.observed.add(n),this.observer.observe(n));let i=t.get(n.dataset.key??"");if(!i||this._thumbs.has(i.type))continue;let o=n.getBoundingClientRect();o.bottom>=-200&&o.top<=e&&this.want(i)}}get byKey(){return new Map(this.entries.map(t=>[t.key,t]))}showVariant(t,e,n){if(this.lite||!this.thumb){this.preview(e?.type??null,n);return}let i=new Map(this._shown);e?i.set(t,e.key):i.delete(t),this._shown=i,e&&this.want(e)}want(t){this._thumbs.has(t.type)||this.wanted.has(t.type)||(this.wanted.add(t.type),this.queue.push(t),this.drain())}drain(){for(;this.drawing<2&&this.queue.length;){let t=this.queue.shift();this.drawing++;let e=`${t.type}|${t.packRelease}|${zg}|1`;vu(e,()=>this.thumb?this.thumb(t):Promise.resolve(null)).then(n=>{if(n){let i=new Map(this._thumbs);i.set(t.type,n),this._thumbs=i}else this.wanted.delete(t.type)}).catch(()=>this.wanted.delete(t.type)).finally(()=>{this.drawing--,this.drain()})}}pick(t){if(this.admin){if(t.run)return t.run();this._recent=[t.key,...this._recent.filter(e=>e!==t.key)].slice(0,Fg),Wa(xu,this._recent),this.dispatchEvent(new CustomEvent("library-add",{detail:{type:t.type,mirror:!!t.mirror},bubbles:!0,composed:!0}))}}preview(t,e){this.lite&&this.dispatchEvent(new CustomEvent("library-preview",{detail:{type:t,element:e},bubbles:!0,composed:!0}))}toggleFav(t){this._fav=this._fav.includes(t)?this._fav.filter(e=>e!==t):[...this._fav,t],Wa($u,this._fav)}toggleOpen(t){let e=new Set(this._open);e.has(t)?e.delete(t):e.add(t),this._open=e,Wa(yu,[...e])}setRoom(t){this.roomTouched=!0,this._room=t}get hits(){return gu(this.entries,{query:this._query,room:this._room,electric:this._electric,light:this._light,outdoor:this._outdoor,live:this._live})}render(){let t=this.t,e=this.hits,n=this._query.trim().length>0,i=this.byKey,o=new Set(e.map(u=>u.key)),s=u=>({key:u.key,label:u.label,kind:u.kind,rooms:u.rooms,entries:[u]}),a=this._recent.map(u=>i.get(u)).filter(u=>!!u&&o.has(u.key)),l=this._fav.map(u=>i.get(u)).filter(u=>!!u&&o.has(u.key)),c=Oa.map(u=>({kind:u,cards:_u(e,u)})).filter(u=>u.cards.length),d=c.filter(u=>u.kind!=="mine"),p=d.length&&!d.some(u=>this._open.has(u.kind))?d[0].kind:null;return m`<input
        class="fp3d-search"
        type="search"
        placeholder=${t("furniture_search")}
        .value=${this._query}
        @input=${u=>this._query=u.target.value}
        @keydown=${u=>{u.key==="Escape"&&(this._query="")}}
      />
      <div class="fp3d-lib-rooms" role="group">
        <button class="fp3d-chip ${this._room===null?"on":""}" @click=${()=>this.setRoom(null)}>${t("lib_room_all")}</button>
        ${Ha.map(u=>m`<button class="fp3d-chip ${this._room===u?"on":""}" @click=${()=>this.setRoom(u)}>${t(`lib_room_${u}`)}</button>`)}
      </div>
      <div class="fp3d-lib-chips">
        <button class="fp3d-chip fp3d-chip-f ${this._electric?"on":""}" @click=${()=>this._electric=!this._electric}>⚡ ${t("lib_chip_electric")}</button>
        <button class="fp3d-chip fp3d-chip-f ${this._light?"on":""}" @click=${()=>this._light=!this._light}>💡 ${t("lib_chip_light")}</button>
        <button class="fp3d-chip fp3d-chip-f ${this._outdoor?"on":""}" @click=${()=>this._outdoor=!this._outdoor}>🌳 ${t("lib_chip_outdoor")}</button>
        ${this.entries.some(u=>u.live)?m`<button class="fp3d-chip fp3d-chip-f ${this._live?"on":""}" title=${this.x("lib_live_hint")} @click=${()=>this._live=!this._live}>✨ ${this.x("lib_live")}</button>`:b}
      </div>
      ${this.roomHint&&this._room===this.roomHint&&!this.roomTouched?m`<p class="fp3d-lib-hint">${t("lib_hint_room")}</p>`:b}
      ${e.length?b:m`<p class="fp3d-lib-hint">${t("furniture_search_none")}</p>`}
      ${a.length?this.section("recent",`\u{1F558} ${t("lib_recent")}`,a.map(s),n,!0):b}
      ${l.length?this.section("fav",`\u2605 ${t("lib_favorites")}`,l.map(s),n,!0):b}
      ${c.map(u=>this.section(u.kind,t(`lib_kind_${u.kind}`),u.cards,n||u.kind===p,u.kind==="mine"))}`}section(t,e,n,i,o){let s=i||o||this._open.has(t),a=this._limits.get(t)??wu,l=n.slice(0,a),c=n.reduce((d,p)=>d+p.entries.length,0);return m`<button class="fp3d-lib-head fp3d-lib-toggle" aria-expanded=${s} @click=${()=>o?void 0:this.toggleOpen(t)}>
        <span class="fp3d-lib-caret">${o?"":s?"\u25BE":"\u25B8"}</span>${e} <span class="fp3d-lib-count">${c}</span>
      </button>
      ${s?m`<div class="fp3d-lib-grid">${au(l,d=>d.key,d=>this.card(d))}</div>
            ${n.length>a?m`<button class="fp3d-lib-more" @click=${()=>{let d=new Map(this._limits);d.set(t,a+wu*2),this._limits=d}}>${this.t("lib_more",{n:n.length-a})}</button>`:b}`:b}`}card(t){let e=this.t,n=t.entries[0],i=t.entries.length>1,o=this._fav.includes(n.key),s=this._shown.get(n.key),a=s&&t.entries.find(d=>d.key===s)||n,l=this._thumbs.get(a.type)??this._thumbs.get(n.type),c=`${t.entries.some(d=>d.live)?"\u2728":""}${n.light?"\u{1F4A1}":n.electric?"\u26A1":""}`;return m`<div class="fp3d-lc ${i?"fp3d-lc-family":""}" title=${a.label} @mouseleave=${()=>i&&this.showVariant(n.key,null,null)}>
      <button
        class="fp3d-lc-main"
        ?disabled=${!this.admin}
        @click=${()=>this.pick(n)}
        @mouseenter=${d=>this.preview(n.type,d.currentTarget)}
        @focus=${d=>this.preview(n.type,d.currentTarget)}
        @mouseleave=${()=>this.preview(null,null)}
        @blur=${()=>this.preview(null,null)}
      >
        ${this.lite?b:m`<span class="fp3d-lc-pic" data-key=${n.key}>${l?m`<img src=${l} alt="" loading="lazy" referrerpolicy="no-referrer" @error=${d=>d.target.style.visibility="hidden"} class=${a.mirror?"fp3d-lc-mirrored":""} />`:m`<span class="fp3d-lc-wait"></span>`}</span>`}
        <span class="fp3d-lc-label">${t.label}${c?m` <span class="fp3d-lc-badge">${c}</span>`:b}</span>
        <span class="fp3d-lc-sub">${n.run?n.packLabel:m`${i?e("lib_sizes",{n:t.entries.length}):La(n.size,this.language)}${n.packLabel?m` · ${n.packLabel}`:m` · ${e("lib_basic")}`}`}</span>
      </button>
      ${i?m`<div class="fp3d-lc-chips">
            ${t.entries.map(d=>m`<button
                title="${d.label} · ${La(d.size,this.language)}"
                ?disabled=${!this.admin}
                class="fp3d-lc-chip ${a.key===d.key&&i&&s?"on":""}"
                @click=${()=>this.pick(d)}
                @mouseenter=${p=>this.showVariant(n.key,d,p.currentTarget)}
                @focus=${p=>this.showVariant(n.key,d,p.currentTarget)}
                @mouseleave=${()=>this.preview(null,null)}
                @blur=${()=>this.preview(null,null)}
              >${d.variant??d.label}</button>`)}
          </div>`:b}
      <button class="fp3d-lc-fav ${o?"on":""}" title=${e(o?"lib_fav_remove":"lib_fav_add")} aria-label=${e(o?"lib_fav_remove":"lib_fav_add")} @click=${()=>this.toggleFav(n.key)}>${o?"\u2605":"\u2606"}</button>
    </div>`}static styles=[Ft,wt`
      :host {
        display: block;
      }
      .fp3d-search {
        position: sticky;
        top: 0;
        z-index: 2;
        width: 100%;
        box-sizing: border-box;
        font: inherit;
        font-size: 14px;
        color: var(--fp3d-text);
        background: var(--fp3d-panel, #0d1424);
        border: 1px solid var(--fp3d-line);
        border-radius: 8px;
        padding: 8px 10px;
        margin: 6px 0 8px;
      }
      .fp3d-lib-rooms,
      .fp3d-lib-chips {
        display: flex;
        flex-wrap: wrap;
        gap: 4px;
        margin-bottom: 6px;
      }
      .fp3d-chip {
        font: inherit;
        font-size: 12px;
        color: var(--fp3d-text);
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid var(--fp3d-line);
        border-radius: 999px;
        padding: 3px 9px;
        cursor: pointer;
        white-space: nowrap;
      }
      .fp3d-chip.on {
        background: var(--fp3d-accent);
        color: #041018;
        border-color: var(--fp3d-accent);
        font-weight: 600;
      }
      .fp3d-chip-f {
        font-size: 11px;
      }
      .fp3d-lib-hint {
        margin: 2px 0 8px;
        font-size: 12px;
        color: var(--fp3d-muted);
      }
      .fp3d-lib-head {
        display: flex;
        align-items: center;
        gap: 6px;
        width: 100%;
        margin: 10px 0 4px;
        padding: 4px 0;
        font: inherit;
        font-size: 13px;
        font-weight: 600;
        color: var(--fp3d-text);
        background: none;
        border: 0;
        border-bottom: 1px solid var(--fp3d-line);
        text-align: left;
        cursor: pointer;
      }
      .fp3d-lib-caret {
        width: 10px;
        color: var(--fp3d-muted);
      }
      .fp3d-lib-count {
        margin-left: auto;
        font-weight: 400;
        font-size: 12px;
        color: var(--fp3d-muted);
        font-variant-numeric: tabular-nums;
      }
      .fp3d-lib-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(108px, 1fr));
        gap: 6px;
      }
      .fp3d-lc {
        position: relative;
        display: flex;
        flex-direction: column;
        background: rgba(255, 255, 255, 0.04);
        border: 1px solid var(--fp3d-line);
        border-radius: 10px;
        overflow: hidden;
      }
      .fp3d-lc:hover {
        border-color: var(--fp3d-accent);
      }
      .fp3d-lc-main {
        display: flex;
        flex-direction: column;
        align-items: stretch;
        gap: 2px;
        padding: 6px 6px 5px;
        font: inherit;
        color: var(--fp3d-text);
        background: none;
        border: 0;
        text-align: left;
        cursor: pointer;
      }
      .fp3d-lc-main:disabled {
        cursor: default;
        opacity: 0.6;
      }
      .fp3d-lc-pic {
        display: block;
        height: 64px;
        border-radius: 6px;
        background: radial-gradient(ellipse at 50% 70%, rgba(80, 200, 255, 0.12), transparent 70%);
      }
      .fp3d-lc-pic img {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: contain;
      }
      .fp3d-lc-pic img.fp3d-lc-mirrored {
        transform: scaleX(-1);
      }
      .fp3d-lc-wait {
        display: block;
        width: 100%;
        height: 100%;
        border-radius: 6px;
        background: rgba(255, 255, 255, 0.03);
      }
      .fp3d-lc-label {
        font-size: 12px;
        font-weight: 500;
        line-height: 1.25;
        padding-right: 16px;
      }
      .fp3d-lc-badge {
        font-size: 10px;
      }
      .fp3d-lc-sub {
        font-size: 10.5px;
        color: var(--fp3d-muted);
        line-height: 1.2;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .fp3d-lc-chips {
        display: flex;
        flex-wrap: wrap;
        gap: 3px;
        padding: 0 6px 6px;
      }
      .fp3d-lc-chip {
        font: inherit;
        font-size: 11px;
        color: var(--fp3d-text);
        background: rgba(255, 255, 255, 0.07);
        border: 1px solid var(--fp3d-line);
        border-radius: 6px;
        padding: 2px 6px;
        cursor: pointer;
        white-space: nowrap;
      }
      .fp3d-lc-chip:hover,
      .fp3d-lc-chip.on {
        border-color: var(--fp3d-accent);
        color: var(--fp3d-accent);
      }
      .fp3d-lc-fav {
        position: absolute;
        top: 4px;
        right: 4px;
        width: 22px;
        height: 22px;
        padding: 0;
        font-size: 14px;
        line-height: 22px;
        color: var(--fp3d-muted);
        background: rgba(4, 16, 24, 0.55);
        border: 0;
        border-radius: 50%;
        cursor: pointer;
      }
      .fp3d-lc-fav.on,
      .fp3d-lc-fav:hover {
        color: #ffd166;
      }
      .fp3d-lib-more {
        display: block;
        width: 100%;
        margin: 6px 0 2px;
        padding: 6px;
        font: inherit;
        font-size: 12px;
        color: var(--fp3d-accent);
        background: none;
        border: 1px dashed var(--fp3d-line);
        border-radius: 8px;
        cursor: pointer;
      }
    `]};customElements.get("fp3d-library")||customElements.define("fp3d-library",Va);function Ce(r,t){if(!he(t))return vt(r,`furn_${t}`);let e=lt(t);return e?$e(e,r?.language??navigator.language):vt(r,"pack_missing_item")}function Og(r,t){let e=r?.states[t.entity]?.state;if(e===void 0)return!1;let n=(t.state??"").trim(),i=n.startsWith("!");i&&(n=n.slice(1).trim());let o=n?n.split(",").map(l=>l.trim()).filter(Boolean):["on"],s=Number(e),a=o.some(l=>{let c=/^([<>]=?)\s*(-?\d+(?:[.,]\d+)?)$/.exec(l);if(c){if(!Number.isFinite(s)||e.trim()==="")return!1;let d=Number(c[2].replace(",","."));return c[1]==="<"?s<d:c[1]==="<="?s<=d:c[1]===">"?s>d:s>=d}return e.toLowerCase()===l.toLowerCase()});return i?!a:a}function Na(r,t){return!t.show_if?.entity||Og(r,t.show_if)}var Ba=class extends ft{static properties={hass:{attribute:!1},packs:{attribute:!1},building:{attribute:!1},_packMsg:{state:!0},_moduleMsg:{state:!0},_review:{state:!0},_open:{state:!0}};constructor(){super(),this._packMsg=null,this._moduleMsg=null,this._review=null;let t=[];try{t=JSON.parse(localStorage.getItem("homeplan3d.ext.open")??"[]")}catch{}this._open=new Set(t)}toggleOpen(t){let e=new Set(this._open);e.has(t)?e.delete(t):e.add(t),this._open=e;try{localStorage.setItem("homeplan3d.ext.open",JSON.stringify([...e]))}catch{}}summaryBar(t,e){let n=this._open.has(t);return m`<button class="fp3d-sum" aria-expanded=${n} @click=${()=>this.toggleOpen(t)}>
      <span class="fp3d-sum-text">${e.map(i=>m`<b>${i.n}</b> ${i.label}`)}</span>
      <span class="fp3d-sum-caret">${n?"\u25BE":"\u25B8"} ${this.t(n?"ext_hide_list":"ext_show_list")}</span>
    </button>`}get isAdmin(){return this.hass?.user?.is_admin??!1}t(t,e){return vt(this.hass,t,e)}render(){return m`<div class="fp3d-ext">
      <header class="fp3d-ext-head">
        <h2>${this.t("ext_title")}</h2>
        <p class="fp3d-sub">${this.t("ext_intro")}</p>
        <div class="fp3d-ext-actions">
          <a class="fp3d-btn" href="https://github.com/Samurai9393/HomePlan3D-main/issues/new/choose" target="_blank" rel="noopener">🐞 ${this.t("help_issue")}</a>
          <a class="fp3d-btn" href="https://github.com/Samurai9393/HomePlan3D-main/discussions/categories/ideas" target="_blank" rel="noopener">💡 ${this.t("help_idea")}</a>
        </div>
      </header>
      <section class="fp3d-ext-card">
        <h3>${this.t("ext_pro")}</h3>
        <div class="fp3d-ext-pro">
          ${[...Xc,...Ei].map(t=>{let e=Ei.includes(t);return m`<div class="fp3d-ext-feature fp3d-ext-on">
              <b>✓ ${this.t(e?`fun_name_${t}`:`pro_name_${t}`)}</b>
              <span class="fp3d-sub">${this.t(e?`fun_feature_${t}`:`pro_feature_${t}`)}</span>
              <span class="fp3d-ext-state">${this.t("ext_active")}</span>
            </div>`})}
        </div>
      </section>
      ${this.renderFun()} ${this.renderPacks()} ${this.renderModules()}
    </div>`}renderFun(){return m`<section class="fp3d-ext-card">
      <h3>🎈 ${this.t("fun_title")}</h3>
      <p class="fp3d-sub">${this.t("fun_moved")}</p>
      ${this.isAdmin?m`<button class="fp3d-btn fp3d-primary" @click=${()=>this.dispatchEvent(new CustomEvent("open-fun-settings",{bubbles:!0,composed:!0}))}>🎈 ${this.t("fun_open_settings")}</button>`:b}
    </section>`}renderPacks(){let t=(this.packs??[]).filter(n=>!n.module&&!n.features?.length),e=t.reduce((n,i)=>n+i.items.length,0);return m`<section class="fp3d-ext-card">
      <h3>${this.t("packs")}</h3>
      ${this.summaryBar("packs",[{n:t.length,label:this.t("ext_sum_packs",{items:e})}])}
      ${(this._open.has("packs")?t:[]).map(n=>m`<div class="fp3d-pack">
          <div>
            <b>${Wt(n,this.hass?.language??"en")}</b>
            <span class="fp3d-sub">${n.module?this.t("pack_module",{publisher:n.publisher}):n.features?.length?this.t("pack_features",{publisher:n.publisher,n:n.features.length}):this.t("pack_by",{publisher:n.publisher,n:n.items.length})}</span>
            ${n.release&&n.release>1?m`<span class="fp3d-sub">v${n.release}</span>`:b}
            ${(n.features??[]).some(i=>!Er(i))?m`<span class="fp3d-sub fp3d-pack-error">${this.t("pack_needs_update")}</span>`:b}
          </div>
          <button class="fp3d-btn fp3d-danger" @click=${()=>this.deletePack(n)}>${this.t("pack_remove")}</button>
        </div>`)}

      <label class="fp3d-btn fp3d-primary fp3d-pack-import">
        ${this.t("pack_import")}
        <input type="file" accept=".fp3dpack,.json,application/json" multiple hidden @change=${n=>this.importPackFile(n)} />
      </label>
      ${this._packMsg?m`<p class="fp3d-sub ${this._packMsg.ok?"fp3d-notice":"fp3d-pack-error"}">${this._packMsg.text}</p>`:b}
      <p class="fp3d-sub">${this.t("packs_hint")}</p>
    </section>`}renderModules(){let t=(this.packs??[]).filter(i=>i.module||i.features?.length),e=t.filter(i=>!i.module).length,n=t.filter(i=>Wi(i));return m`<section class="fp3d-ext-card">
      <h3>${this.t("settings_modules")}</h3>
      ${this.summaryBar("modules",[{n:t.length-e,label:this.t("ext_sum_modules")},{n:e,label:this.t("ext_sum_feature_packs")}])}
      ${n.length?m`<p class="fp3d-sub fp3d-module-waits">
            ${this.t("modules_waiting",{n:n.length})}
            ${n.map(i=>m`<button class="fp3d-btn fp3d-primary" @click=${()=>{this.openReview(i)}}>${Wt(i,this.hass?.language??"en")}</button>`)}
          </p>`:b}
      ${t.length?this._open.has("modules")?t.map(i=>m`<div class="fp3d-pack">
              <div>
                <b>${Wt(i,this.hass?.language??"en")}</b>
                <span class="fp3d-sub">${i.module?this.t("pack_module",{publisher:i.publisher}):this.t((i.features??[]).every(o=>o.startsWith("fun_"))?"pack_fun_module":"pack_pro_module",{publisher:i.publisher})}${i.release&&i.release>1?` \xB7 v${i.release}`:""}</span>
                ${(i.features??[]).some(o=>!Er(o))?m`<span class="fp3d-sub fp3d-pack-error">${this.t("pack_needs_update")}</span>`:b}
                ${i.module&&i.module.approved!==!0?m`<span class="fp3d-sub fp3d-module-waits">${this.t("module_waits")}</span>`:i.pending?m`<span class="fp3d-sub fp3d-module-waits">${this.t("module_update_waits",{from:i.release??1,to:i.pending.release})}</span>`:b}
              </div>
              <div class="fp3d-module-actions">
                ${Wi(i)?m`<button class="fp3d-btn fp3d-primary" @click=${()=>{this.openReview(i)}}>${this.t(i.module?.approved===!0?"module_review_update":"module_review")}</button>`:b}
                <button class="fp3d-btn fp3d-danger" @click=${()=>this.deletePack(i)}>${this.t("pack_remove")}</button>
              </div>
            </div>`):b:m`<p class="fp3d-sub">${this.t("modules_none")}</p>`}
      ${this.renderReview()}
      <label class="fp3d-btn fp3d-primary fp3d-pack-import">
        ${this.t("module_import")}
        <input type="file" accept=".fp3dpack,.json,application/json" multiple hidden @change=${i=>this.importPackFile(i,!0)} />
      </label>
      ${this._moduleMsg?m`<p class="fp3d-sub ${this._moduleMsg.ok?"fp3d-notice":"fp3d-pack-error"}">${this._moduleMsg.text}</p>`:b}
      <p class="fp3d-sub">${this.t("module_import_hint")}</p>
    </section>`}async importPackFile(t,e=!1){let n=t.target,i=[...n.files??[]];if(n.value="",!i.length||!this.hass)return;let o=[],s=[];for(let c of i)try{let d=await $i(this.hass,await c.text()),p=this.t("pack_imported",{name:d.name,publisher:d.publisher,n:d.items});o.push(d.approval?`${p} ${this.t("module_imported_waits")}`:p)}catch(d){let{code:p,message:u}=d??{},h=`pack_error_${p}`,f=this.t(h,{detail:u??String(d)});s.push(`${c.name}: ${f===h?this.t("pack_error_other",{detail:u??String(d)}):f}`)}o.length&&this.dispatchEvent(new CustomEvent("packs-changed",{bubbles:!0,composed:!0}));let a=i.length>1?[this.t("packs_imported_n",{n:o.length,total:i.length})]:[],l={ok:s.length===0,text:[...a,...o,...s].join(" \xB7 ")};e?this._moduleMsg=l:this._packMsg=l}async openReview(t){if(this.hass){this._open=new Set([...this._open,"modules"]),this._review={pack:t,data:null,error:null,busy:!0},this.updateComplete.then(()=>this.renderRoot.querySelector(".fp3d-review")?.scrollIntoView({block:"nearest",behavior:"smooth"}));try{let e=await rc(this.hass,t.id,t.module?.approved===!0&&!!t.pending);this._review={pack:t,data:e,error:null,busy:!1}}catch(e){let{code:n,message:i}=e??{};this._review={pack:t,data:null,error:n==="unauthorized"?this.t("module_review_admin"):i??String(e),busy:!1}}}}async approveReview(){let t=this._review;if(!(!this.hass||!t?.data)){this._review={...t,busy:!0};try{await ac(this.hass,t.pack.id,t.data.sha),this._review=null,this._moduleMsg={ok:!0,text:this.t("module_approved",{name:Wt(t.pack,this.hass.language??"en")})},this.dispatchEvent(new CustomEvent("packs-changed",{bubbles:!0,composed:!0}))}catch(e){let{code:n,message:i}=e??{};this._review={...t,busy:!1,error:n==="unauthorized"?this.t("module_review_admin"):i??String(e)}}}}renderReview(){let t=this._review;if(!t)return b;let e=t.data;return m`<div class="fp3d-review" role="dialog" aria-modal="true">
      <h4>${this.t("module_review_title",{name:Wt(t.pack,this.hass?.language??"en")})}</h4>
      ${e?m`<p class="fp3d-sub">${this.t("module_review_meta",{publisher:e.publisher,release:e.release,kb:Math.max(1,Math.round(e.code.length/1024)),sha:e.sha})}</p>
            <p class="fp3d-sub">${this.t("module_review_note")}</p>
            <pre class="fp3d-review-code">${e.code}</pre>`:t.busy?m`<p class="fp3d-sub">…</p>`:b}
      ${t.error?m`<p class="fp3d-sub fp3d-pack-error">${t.error}</p>`:b}
      <div class="fp3d-module-actions">
        <button class="fp3d-btn" @click=${()=>this._review=null}>${this.t("cancel")}</button>
        <button class="fp3d-btn fp3d-primary" ?disabled=${!e||t.busy} @click=${()=>{this.approveReview()}}>${this.t("module_approve")}</button>
      </div>
    </div>`}async deletePack(t){!this.hass||!confirm(this.t("pack_remove_confirm",{name:Wt(t,this.hass?.language??"en")}))||(await lc(this.hass,t.id),this._packMsg=null,this.dispatchEvent(new CustomEvent("packs-changed",{bubbles:!0,composed:!0})))}static styles=[Ft,Qt,wt`
      .fp3d-sum {
        display: grid;
        gap: 6px;
        width: 100%;
        margin: 4px 0 8px;
        padding: 10px 12px;
        border-radius: 12px;
        border: 1px solid var(--fp3d-line, rgba(120, 190, 255, 0.22));
        background: rgba(4, 8, 18, 0.35);
        color: inherit;
        font: inherit;
        text-align: left;
        cursor: pointer;
      }
      .fp3d-sum-text {
        display: flex;
        flex-wrap: wrap;
        gap: 4px 14px;
        font-size: 0.92em;
      }
      .fp3d-sum-caret {
        color: var(--fp3d-muted, #8ea3c4);
        font-size: 0.85em;
      }
      :host {
        display: block;
        overflow: auto;
      }
      .fp3d-ext {
        max-width: 920px;
        margin: 0 auto;
        padding: 20px 16px 40px;
        display: grid;
        gap: 16px;
      }
      .fp3d-ext-head {
        display: grid;
        gap: 8px;
        justify-items: start;
      }
      .fp3d-ext-head a {
        text-decoration: none;
      }
      .fp3d-ext-actions,
      .fp3d-ext-links {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
        align-items: center;
      }
      .fp3d-ext-head h2 {
        margin: 0;
        font-size: 22px;
      }
      .fp3d-ext-card {
        padding: 14px 16px;
        border: 1px solid var(--fp3d-line);
        border-radius: 14px;
        background: var(--fp3d-chrome);
      }
      .fp3d-ext-card h3 {
        margin: 0 0 8px;
        font-size: 13px;
        text-transform: uppercase;
        letter-spacing: 0.06em;
        color: var(--fp3d-soft);
      }
      .fp3d-ext-pro {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
        gap: 10px;
      }
      .fp3d-ext-feature {
        display: grid;
        gap: 6px;
        align-content: start;
        padding: 12px;
        border: 1px solid var(--fp3d-accent);
        border-radius: 12px;
      }
      .fp3d-ext-state {
        color: var(--fp3d-accent);
        font-weight: 600;
        font-size: 13px;
      }
      .fp3d-sub {
        color: var(--fp3d-soft);
        font-size: 13px;
      }
      .fp3d-notice {
        color: var(--fp3d-accent);
      }
      .fp3d-pack {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        padding: 8px 0;
        border-bottom: 1px solid var(--fp3d-line);
      }
      .fp3d-pack div {
        display: grid;
        gap: 2px;
      }
      .fp3d-pack-import {
        display: block;
        margin-top: 10px;
        text-align: center;
        cursor: pointer;
      }
      .fp3d-pack-error {
        color: var(--fp3d-danger);
      }
      .fp3d-module-waits {
        color: var(--fp3d-accent);
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
      }
      .fp3d-module-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        justify-content: flex-end;
      }
      .fp3d-review {
        margin: 10px 0;
        padding: 12px;
        border: 1px solid var(--fp3d-accent);
        border-radius: 10px;
        display: grid;
        gap: 8px;
      }
      .fp3d-review h4 {
        margin: 0;
      }
      .fp3d-review .fp3d-sub {
        overflow-wrap: anywhere;
      }
      .fp3d-review-code {
        max-height: 50vh;
        overflow: auto;
        margin: 0;
        padding: 8px;
        font-size: 11px;
        line-height: 1.4;
        white-space: pre-wrap;
        word-break: break-word;
        background: rgba(0, 0, 0, 0.35);
        border-radius: 6px;
      }
    `]};customElements.get("fp3d-extensions")||customElements.define("fp3d-extensions",Ba);var ja=class extends ft{static properties={hass:{attribute:!1},building:{attribute:!1},packs:{attribute:!1},admin:{type:Boolean},edit:{attribute:!1}};constructor(){super(),this.building=null,this.admin=!1,this.edit=null}get isAdmin(){return this.admin}t(t,e){return vt(this.hass,t,e)}editPlan(t){this.edit?.(t)}render(){return this.renderFun()}renderFun(){let t=Ei;if(!t.length)return b;let e=this.building?.settings.pets??null,n=e?.list??[],i=e?.on!==!1,o=(this.building?.floors??[]).filter(l=>l.rooms.length).sort((l,c)=>l.elevation-c.elevation),s=l=>this.editPlan(c=>{let d={on:c.settings.pets?.on!==!1,list:[...c.settings.pets?.list??[]]};l(d),c.settings.pets=d}),a=(l,c)=>s(d=>d.list=d.list.map(p=>p.id===l?{...p,...c}:p));return m`<section class="fp3d-fun">
      <p class="fp3d-sub">${this.t("fun_intro_settings")}</p>
      ${t.map(l=>l==="fun_halloween"?this.renderHalloween():l==="fun_winter"?this.renderWinter():m`<div class="fp3d-ext-feature fp3d-ext-on">
              <b>✓ ${this.t("fun_name_pets")}</b>
              <span class="fp3d-sub">${this.t("fun_feature_pets")}</span>
              ${this.isAdmin&&this.building?m`<label class="fp3d-check"><input type="checkbox" .checked=${i} @change=${c=>s(d=>d.on=c.target.checked)} /> ${this.t("pets_show")}</label>
                    ${n.map(c=>m`<div class="fp3d-pet-row">
                        <select
                          aria-label=${this.t("pet_kind")}
                          @change=${d=>{let p=d.target.value,u=ri[p];a(c.id,{kind:p,fur:u.includes(c.fur)?c.fur:u[0],breed:p==="dog"?c.breed??"labrador":null})}}
                        >
                          ${["cat","dog","rabbit"].map(d=>m`<option value=${d} ?selected=${c.kind===d}>${this.t(`pet_kind_${d}`)}</option>`)}
                        </select>
                        ${c.kind==="dog"?m`<select aria-label=${this.t("pet_breed")} @change=${d=>a(c.id,{breed:d.target.value})}>
                              ${Pl.map(d=>m`<option value=${d} ?selected=${(c.breed??"labrador")===d}>${this.t(`pet_breed_${d}`)}</option>`)}
                            </select>`:b}
                        <input type="text" maxlength="30" .value=${c.name} placeholder=${this.t("pet_name")} aria-label=${this.t("pet_name")} @change=${d=>a(c.id,{name:d.target.value.trim()})} />
                        <select aria-label=${this.t("pet_fur")} @change=${d=>a(c.id,{fur:d.target.value})}>
                          ${ri[c.kind].map(d=>m`<option value=${d} ?selected=${c.fur===d}>${this.t(`pet_fur_${d}`)}</option>`)}
                        </select>
                        ${o.length>1?m`<select title=${this.t("pet_floor")} aria-label=${this.t("pet_floor")} @change=${d=>a(c.id,{floor_id:d.target.value||null})}>
                              ${o.map((d,p)=>m`<option value=${p===0?"":d.id} ?selected=${(c.floor_id??o[0].id)===d.id}>🏠 ${d.name}</option>`)}
                            </select>`:b}
                        <button class="fp3d-btn" title=${this.t("delete")} @click=${()=>s(d=>d.list=d.list.filter(p=>p.id!==c.id))}>✕</button>
                      </div>`)}
                    ${n.length<8?m`<button class="fp3d-btn" @click=${()=>s(c=>c.list.push({id:`pet_${Date.now().toString(36)}`,kind:"cat",name:"",fur:ri.cat[c.list.length%ri.cat.length]}))}>+ ${this.t("pet_add")}</button>`:b}`:b}
            </div>`)}
    </section>`}renderWinter(){let t=this.building?.settings.winter??{},e=o=>this.editPlan(s=>s.settings.winter={...s.settings.winter??{},...o}),n=(o,s,a)=>m`<label class="fp3d-check"><input type="checkbox" .checked=${o} @change=${l=>e(a(l.target.checked))} /> ${this.t(s)}</label>`,i=this.hass?Object.keys(this.hass.states).filter(o=>/^(light|switch|input_boolean)\./.test(o)).sort().map(o=>({id:o,label:ht(this.hass,o)})):[];return m`<div class="fp3d-ext-feature fp3d-ext-on">
      <b>✓ ❄️ ${this.t("fun_name_winter")}</b>
      <span class="fp3d-sub">${this.t("fun_feature_winter")}</span>
      ${this.isAdmin&&this.building?m`${n(t.roof_lights!==!1,"winter_roof_lights",o=>({roof_lights:o}))}
            ${t.roof_lights!==!1?m`<label class="fp3d-field"
                    >${this.t("winter_roof_entity")}
                    <fp3d-entity-picker
                      .options=${i}
                      .fixed=${[{id:"none",label:this.t("winter_roof_auto")}]}
                      .value=${t.roof_entity??"none"}
                      .placeholder=${this.t("entity_search")}
                      @change=${o=>{o.stopPropagation(),e({roof_entity:o.detail.value==="none"?null:o.detail.value})}}
                    ></fp3d-entity-picker
                  ></label>
                  ${n(!!t.roof_color,"winter_roof_color",o=>({roof_color:o}))}
                  ${n(t.roof_outline!==!1,"winter_roof_outline",o=>({roof_outline:o}))}`:b}
            ${n(t.snow!==!1,"winter_snow",o=>({snow:o}))} ${n(t.firework!==!1,"winter_firework",o=>({firework:o}))}`:b}
      <span class="fp3d-sub">${this.t("winter_deco_hint")}</span>
    </div>`}renderHalloween(){let t=this.building?.settings.halloween?.ghost!==!1;return m`<div class="fp3d-ext-feature fp3d-ext-on">
      <b>✓ 🎃 ${this.t("fun_name_halloween")}</b>
      <span class="fp3d-sub">${this.t("fun_feature_halloween")}</span>
      ${this.isAdmin&&this.building?m`<label class="fp3d-check"
            ><input
              type="checkbox"
              .checked=${t}
              @change=${e=>this.editPlan(n=>n.settings.halloween={...n.settings.halloween??{},ghost:e.target.checked})}
            />
            ${this.t("halloween_ghost")}</label
          >`:b}
      <span class="fp3d-sub">${this.t("halloween_deco_hint")}</span>
    </div>`}static styles=[Ft,Qt,wt`
      :host {
        display: block;
      }
      .fp3d-fun {
        display: grid;
        gap: 10px;
      }
      .fp3d-ext-feature {
        display: grid;
        gap: 6px;
        align-content: start;
        padding: 12px;
        border: 1px solid var(--fp3d-line);
        border-radius: 12px;
      }
      .fp3d-ext-on {
        border-color: var(--fp3d-accent);
      }
      .fp3d-pet-row {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        align-items: center;
        margin-top: 6px;
      }
      .fp3d-pet-row select,
      .fp3d-pet-row input[type="text"] {
        padding: 6px 10px;
        border-radius: 10px;
        border: 1px solid var(--fp3d-line, rgba(120, 190, 255, 0.25));
        background: rgba(4, 8, 18, 0.6);
        color: inherit;
        font: inherit;
      }
      .fp3d-pet-row input[type="text"] {
        flex: 1;
        min-width: 110px;
      }
      .fp3d-ext-links {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
        align-items: center;
      }
      .fp3d-ext-link {
        color: var(--fp3d-accent);
        font-weight: 600;
        font-size: 13px;
      }
      .fp3d-sub {
        color: var(--fp3d-soft);
        font-size: 13px;
      }
    `]};customElements.get("fp3d-fun-packs")||customElements.define("fp3d-fun-packs",ja);var Hg="alarm_control_panel|automation|binary_sensor|button|calendar|camera|climate|counter|cover|date|datetime|device_tracker|event|fan|group|humidifier|image|input_boolean|input_button|input_datetime|input_number|input_select|input_text|lawn_mower|light|lock|media_player|notify|number|person|remote|scene|script|select|sensor|siren|sun|switch|text|time|timer|todo|update|vacuum|valve|water_heater|weather|zone",ow=[[/\b(?:https?|wss?|file|blob|data|ftp):[^\s'"<>)\]]*/gi,"<url>"],[/\beyJ[\w-]+\.[\w-]+\.[\w-]+/g,"<token>"],[/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g,"<email>"],[/\b\d{1,3}(?:\.\d{1,3}){3}(?::\d+)?\b/g,"<ip>"],[/\b[0-9a-f]{1,4}(?::[0-9a-f]{0,4}){2,7}\b/gi,"<ip>"],[new RegExp(`\\b(?:${Hg})\\.[a-z0-9_]+\\b`,"g"),"<entity>"],[/\b[a-z][a-z0-9_]*\.[a-z0-9]*_[a-z0-9_]*\b/g,"<entity>"],[/\b[0-9a-f]{16,}\b/gi,"<id>"]];var ku="4.0.9";var Mu;function Su(){let r=new URL("./homeplan3d-card-editor.js?v=81ec4ddaf8fa",new URL(import.meta.url)).href;return Mu??=import(r),Mu}var Ka="custom:homeplan3d-card",Eu="homeplan3d.template_preview",Iu="homeplan3d.template_screen",Pu=56,si={tablet:{w:1280,h:800,label:"card_template_screen_tablet"},small:{w:1024,h:600,label:"card_template_screen_small"},upright:{w:800,h:1280,label:"card_template_screen_upright"},phone:{w:390,h:844,label:"card_template_screen_phone"}};function Lg(){try{let r=localStorage.getItem(Iu);return r&&r in si?r:"tablet"}catch{return"tablet"}}function Dg(){try{return localStorage.getItem(Eu)!=="0"}catch{return!0}}var Ua=class extends ft{static properties={hass:{attribute:!1},building:{attribute:!1},plan:{attribute:!1},admin:{type:Boolean},edit:{attribute:!1},_selected:{state:!0},_ready:{state:!0},_note:{state:!0},_preview:{state:!0},_reloading:{state:!0},_scale:{state:!0},_screen:{state:!0},_open:{state:!0},_big:{state:!0},initial:{attribute:!1}};get planLine(){return!!this.plan&&this.plan!=="main"}openTimer;stageObserver=null;previewCard=null;previewKey="";shown="";noteTimer;constructor(){super(),this.plan=null,this.building=null,this.admin=!1,this.edit=null,this._selected=null,this._ready=!1,this._note=null,this._preview=Dg(),this._reloading=!1,this._scale=.5,this._screen=Lg(),this._open=null,this._big=!1,this.initial=null}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.openTimer),this.openTimer=void 0,this.stageObserver?.disconnect(),this.stageObserver=null}screenOf(t){return Nt(t).phone?"phone":this._screen}previewHeight(t){let e=si[this.screenOf(t)],n=Nt(t);return n.fill?e.h-Pu:Math.min(e.h-Pu,Math.max(150,n.height??420))}setScreen(t){this._screen=t,this.previewKey="";try{localStorage.setItem(Iu,t)}catch{}}previewOf(t){if(!this._preview||!customElements.get("homeplan3d-card"))return b;this.previewCard||(this.previewCard=document.createElement("homeplan3d-card"),this.previewCard.preview=!0);let e=Nt(t),n=this.planLine?{plan:this.plan}:{},i=JSON.stringify([e,n,this.screenOf(t)]);if(i!==this.previewKey){this.previewKey=i;try{this.previewCard.setConfig({...e,...n,type:Ka,height:this.previewHeight(t),fill:!1,fullscreen_button:!1})}catch{}}this.hass&&(this.previewCard.hass={...this.hass,callService:async()=>{}});let o=this.previewHeight(t),s=si[this.screenOf(t)].w;return m`<div class="fp3d-tpl-stage" style="height:${Math.round(o*this._scale)}px;max-width:${Math.round(s*this._scale)}px">
        <div class="fp3d-tpl-screen" style="width:${s}px;height:${o}px;transform:scale(${this._scale})">${this.previewCard}</div>
      </div>
      <span class="fp3d-sub">${this.t("card_template_preview_look")}</span>`}togglePreview(){this._preview=!this._preview,this._preview||(this.previewCard=null),this.previewKey="";try{localStorage.setItem(Eu,this._preview?"1":"0")}catch{}}watchOpen(){if(this.openTimer||!this.hass||!this.admin)return;let t=()=>{this.hass&&tc(this.hass).then(e=>this._open=e,()=>{clearInterval(this.openTimer),this._open=null})};t(),this.openTimer=setInterval(t,5e3)}connectedCallback(){super.connectedCallback(),Su().then(()=>this._ready=!0,()=>this._note=this.t("card_templates_no_editor"))}t(t,e){return vt(this.hass,t,e)}get templates(){return this.building?.card_templates??[]}get current(){let t=this.templates,e=this._selected??this.initial;return t.find(n=>n.id===e)??t.find(n=>!!e&&n.aliases?.includes(e))??t[0]}editTemplates(t){this.edit?.(e=>{let n=e.card_templates??[];t(n),n.length?e.card_templates=n:delete e.card_templates})}add(t,e=!1){let n=t?this.t("card_template_copy_name",{name:t.name}):this.t(e?"card_template_new_name_phone":"card_template_new_name"),i=Ki(n,this.templates.flatMap(o=>this.idsOf(o)));this.editTemplates(o=>o.push({id:i,name:n,config:t?structuredClone(t.config):e?{phone:!0,fill:!0}:{}})),this._selected=i}deleteTemplate(t){confirm(this.t("card_template_delete_ask",{name:t.name}))&&(this.editTemplates(e=>e.splice(e.findIndex(n=>n.id===t.id),1)),this._selected=null)}note(t){this._note=t,clearTimeout(this.noteTimer),this.noteTimer=setTimeout(()=>this._note=null,5e3)}async reload(t){if(!(!this.hass||this._reloading)){this._reloading=!0;try{window.fp3dReloadSent=Date.now(),await nc(this.hass,t),this.note(this.t("card_template_reloaded")),setTimeout(()=>this._reloading=!1,8e3)}catch{this._reloading=!1,this.note(this.t("card_template_reload_failed"))}}}setOption(t,e){this.editTemplates(n=>{let i=n.find(o=>o.id===t.id);i&&gs(i,{...Nt(i),...e})})}whereOptions(t){let e=this.hass?.areas??{},n=(this.building?.floors??[]).map(s=>({name:s.name,rooms:s.rooms.filter(a=>a.area_id&&e[a.area_id])})).filter(s=>s.rooms.length),i=new Set(n.flatMap(s=>s.rooms.map(a=>a.area_id))),o=Object.values(e).filter(s=>!i.has(s.area_id)).sort((s,a)=>s.name.localeCompare(a.name));return m`${n.map(s=>m`<optgroup label=${s.name}>
          ${s.rooms.map(a=>m`<option value=${a.area_id} ?selected=${a.area_id===t}>${a.name}</option>`)}
        </optgroup>`)}
      ${o.length?m`<optgroup label=${this.t("card_template_where_other")}>
            ${o.map(s=>m`<option value=${s.area_id} ?selected=${s.area_id===t}>${s.name}</option>`)}
          </optgroup>`:b}`}idsOf(t){return[t.id,...t.aliases??[]]}updated(t){super.updated(t),(t.has("hass")||t.has("admin"))&&this.watchOpen();let e=this.current,n=this.renderRoot.querySelector("homeplan3d-card-editor"),i=this.renderRoot.querySelector(".fp3d-tpl-stage")?.parentElement;if(i&&!this.stageObserver?(this.stageObserver=new ResizeObserver(([s])=>{let a=Math.min(1,s.contentRect.width/si[this._screen].w);a>0&&Math.abs(a-this._scale)>.005&&(this._scale=a)}),this.stageObserver.observe(i)):!i&&this.stageObserver&&(this.stageObserver.disconnect(),this.stageObserver=null),t.has("_screen")&&this.stageObserver&&(this.stageObserver.disconnect(),this.stageObserver=null,this.requestUpdate()),!e||!n?.setConfig)return;let o=JSON.stringify([e.id,Nt(e)]);o!==this.shown&&(this.shown=o,n.setConfig({type:Ka,...Nt(e)}))}changed(t,e){e.stopPropagation();let{type:n,template:i,...o}=e.detail.config;this.shown=JSON.stringify([t.id,o]),this.editTemplates(s=>{let a=s.find(l=>l.id===t.id);a&&gs(a,o)})}renderMode(t,e){let n=t.live!==!1,i=o=>this.editTemplates(s=>{let a=s.find(l=>l.id===t.id);a&&o(a)});return m`<div class="fp3d-tpl-mode">
      <span class="fp3d-sub">${this.t("card_template_mode")}</span>
      <div class="fp3d-seg">
        <button aria-pressed=${n} ?disabled=${!e} @click=${()=>i(o=>Fa(o,!0))}>${this.t("card_template_live")}</button>
        <button aria-pressed=${!n} ?disabled=${!e} @click=${()=>i(o=>Fa(o,!1))}>${this.t("card_template_manual")}</button>
      </div>
      ${!n&&t.draft?m`<span class="fp3d-tpl-warn"
            >${this.t("card_template_pending")}
            <button class="fp3d-btn fp3d-primary" ?disabled=${!e} @click=${()=>{i(Ta),this.shown="",this.note(this.t("card_template_published"))}}>⇪ ${this.t("card_template_publish")}</button>
            <button class="fp3d-btn" ?disabled=${!e} @click=${()=>{i(o=>{delete o.draft}),this.shown=""}}>${this.t("card_template_discard")}</button></span
          >`:b}
    </div>`}render(){let t=this.templates,e=this.current,n=this.admin;return m`<div class="fp3d-tpl">
      <p class="fp3d-sub">${this.t("card_templates_intro")}</p>
      <div class="fp3d-tpl-layout">
        <nav class="fp3d-tpl-side" aria-label=${this.t("card_templates_screens")}>
          ${[!1,!0].map(i=>{let o=t.filter(s=>!!Nt(s).phone===i);return m`<div class="fp3d-tpl-group">
              <h4>${this.t(i?"card_templates_phones":"card_templates_screens")}</h4>
              ${o.map(s=>m`<button class="fp3d-tpl-item" aria-current=${s.id===e?.id} @click=${()=>this._selected=s.id}>${s.name||s.id}</button>`)}
              ${o.length?b:m`<span class="fp3d-sub">${this.t("card_templates_none")}</span>`}
              ${n?m`<button class="fp3d-tpl-item fp3d-tpl-add" @click=${()=>this.add(void 0,i)}>+ ${this.t("card_template_new")}</button>`:b}
            </div>`})}
        </nav>
        <div class="fp3d-tpl-main">
          ${t.length?b:m`<p class="fp3d-sub">${this.t("card_templates_empty")}</p>`}
          ${e?this.renderTemplate(e,n):b}
        </div>
      </div>
      ${n?m`<div class="fp3d-tpl-reload">
            <button class="fp3d-btn" ?disabled=${this._reloading} @click=${()=>{this.reload([])}}>
              ⟳ ${this.t(this._reloading?"card_template_reloading":"card_template_reload_all")}
            </button>
            <span class="fp3d-sub">${this.t("card_template_reload_hint")}</span>
          </div>`:b}
      ${this._note?m`<p class="fp3d-tpl-note" role="status">${this._note}</p>`:b}
      ${n?this.renderOpen(e):b}
    </div>`}renderOpen(t){let e=this._open;if(!e)return b;let n=this.hass?.language??"en",i=s=>s?this.templates.find(a=>a.id===s||a.aliases?.includes(s)):void 0,o=s=>{let a=new Date(s*1e3);return a.toDateString()===new Date().toDateString()?a.toLocaleTimeString(n,{hour:"2-digit",minute:"2-digit"}):a.toLocaleDateString(n,{day:"numeric",month:"short"})};return m`<section class="fp3d-tpl-open">
      <b>${this.t("screens_title")} (${e.length})</b>
      <span class="fp3d-sub">${this.t("screens_hint")}</span>
      ${e.length?m`<ul>
            ${e.map(s=>{let a=i(s.template),l=s.kind==="panel"?this.t("screens_panel"):a?a.name:s.template?s.template:this.t("screens_card_own"),c=!!s.version&&s.version!==ku;return m`<li class=${!!a&&a===t?"fp3d-tpl-mine":""}>
                <span class="fp3d-tpl-dev">${s.kind==="panel"?"\u{1F5A5}":"\u{1F4F1}"} <b>${s.device||this.t("screens_unknown_device")}</b>${s.user?m` · ${s.user}`:b}</span>
                <span>${l}${s.screen&&s.screen!==a?.name?m` · “${s.screen}”`:b}</span>
                <span class="fp3d-sub">${this.t("screens_since",{time:o(s.since)})}${s.version?` \xB7 v${s.version}`:""}</span>
                <span class="fp3d-tpl-old">${c?this.t("screens_old"):""}</span>
                ${s.reloadable?m`<button
                      class="fp3d-btn"
                      @click=${()=>{this.hass&&(window.fp3dReloadSent=0,ec(this.hass,s.id).then(()=>this.note(this.t("card_template_reloaded"))))}}
                    >
                      ⟳ ${this.t("screens_reload")}
                    </button>`:m`<span></span>`}
              </li>`})}
          </ul>`:m`<span class="fp3d-sub">${this.t("screens_none")}</span>`}
    </section>`}renderTemplate(t,e){let n=`type: ${Ka}
${this.planLine?`plan: ${this.plan}
`:""}template: ${t.id}`;return m`<div class="fp3d-tpl-card">
      <div class="fp3d-tpl-head">
        <label class="fp3d-field fp3d-tpl-name"
          >${this.t("card_template_name")}
          <input
            type="text"
            maxlength="80"
            .value=${t.name}
            ?disabled=${!e}
            @change=${i=>{let o=i.target.value.trim();if(!o)return;let s=t.id;this.editTemplates(a=>s=ou(a,t.id,o)?.id??s),this._selected=s,this.shown=""}}
          />
        </label>
        ${e?m`<button class="fp3d-btn" @click=${()=>this.add(t)}>${this.t("card_template_duplicate")}</button>
              <button class="fp3d-btn fp3d-danger" @click=${()=>this.deleteTemplate(t)}>${this.t("delete")}</button>`:b}
      </div>
      ${this.renderMode(t,e)}
      <label class="fp3d-field" style=${Nt(t).phone?"display:none":""}
        >${this.t("card_template_where")}
        <select
          ?disabled=${!e}
          @change=${i=>{let o=i.target.value;this.editTemplates(s=>{let a=s.find(d=>d.id===t.id);if(!a)return;let{voice_area:l,...c}=Nt(a);gs(a,o?{...c,voice_area:o}:c)})}}
        >
          <option value="" ?selected=${!Nt(t).voice_area}>${this.t("card_voice_area_none")}</option>
          ${this.whereOptions(Nt(t).voice_area)}
        </select>
        <span class="fp3d-sub">${this.t("card_template_where_hint")}</span>
        ${Nt(t).voice_area&&!Nt(t).voice?m`<span class="fp3d-tpl-warn"
              >${this.t("card_template_voice_off")}
              ${e?m`<button class="fp3d-btn" @click=${()=>this.setOption(t,{voice:!0})}>🎙 ${this.t("card_template_voice_on")}</button>`:b}</span
            >`:b}
      </label>
      <details class="fp3d-tpl-use">
        <summary>${this.t("card_template_use_title")}</summary>
        <span class="fp3d-sub">${this.t("card_template_use")}</span>
        <pre>${n}</pre>
        <div class="fp3d-tpl-row">
          <button class="fp3d-btn" @click=${()=>{navigator.clipboard?.writeText(n).then(()=>this.note(this.t("card_template_copied")),()=>{})}}>${this.t("card_template_copy")}</button>
          ${e?m`<button class="fp3d-btn" ?disabled=${this._reloading} @click=${()=>{this.reload(this.idsOf(t))}}>
                ⟳ ${this.t(this._reloading?"card_template_reloading":"card_template_reload")}
              </button>`:b}
        </div>
      </details>
      <div class="fp3d-tpl-split ${this._preview?"":"fp3d-tpl-nopreview"} ${this._preview&&this._big?"fp3d-tpl-big":""}">
        <div class="fp3d-tpl-preview">
          <div class="fp3d-tpl-row">
            <b>${this.t("card_template_preview")}</b>
            ${this._preview&&!Nt(t).phone?m`<select class="fp3d-tpl-size" aria-label=${this.t("card_template_screen")} @change=${i=>this.setScreen(i.target.value)}>
                  ${Object.keys(si).map(i=>m`<option value=${i} ?selected=${i===this._screen}>${this.t(si[i].label)}</option>`)}
                </select>`:b}
            ${this._preview?m`<button class="fp3d-btn" aria-pressed=${this._big} @click=${()=>this._big=!this._big}>${this._big?"\u2921":"\u2922"} ${this.t(this._big?"card_template_preview_small":"card_template_preview_big")}</button>`:b}
            <button class="fp3d-btn" @click=${()=>this.togglePreview()}>${this.t(this._preview?"card_template_preview_off":"card_template_preview_on")}</button>
          </div>
          ${this.previewOf(t)}
        </div>
        ${this._ready?m`<homeplan3d-card-editor
              class="fp3d-tpl-form"
              embedded
              ?inert=${!e}
              .hass=${this.hass}
              .building=${this.building}
              @config-changed=${i=>this.changed(t,i)}
            ></homeplan3d-card-editor>`:m`<p class="fp3d-sub">${this.t("loading")}</p>`}
      </div>
    </div>`}static styles=[Ft,Qt,wt`
      :host {
        display: block;
        color-scheme: dark;
      }
      .fp3d-tpl {
        display: grid;
        gap: 12px;
      }
      .fp3d-tpl-list,
      .fp3d-tpl-row,
      .fp3d-tpl-reload {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        align-items: center;
      }
      .fp3d-tpl-card {
        display: grid;
        gap: 12px;
        padding: 12px;
        border: 1px solid var(--fp3d-accent);
        border-radius: 12px;
      }
      .fp3d-tpl-head {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        align-items: end;
      }
      .fp3d-tpl-name {
        flex: 1;
        min-width: 160px;
      }
      .fp3d-tpl-use {
        display: grid;
        gap: 6px;
      }
      pre {
        margin: 0;
        padding: 8px 10px;
        border-radius: 8px;
        background: rgba(4, 8, 18, 0.6);
        border: 1px solid var(--fp3d-line);
        font-size: 13px;
        white-space: pre-wrap;
        user-select: all;
      }
      /* the preview on the left (it stays in sight while the form scrolls), the form on the right */
      .fp3d-tpl-layout {
        display: grid;
        grid-template-columns: 210px minmax(0, 1fr);
        gap: 16px;
        align-items: start;
      }
      .fp3d-tpl-side {
        position: sticky;
        top: 0;
        display: grid;
        gap: 16px;
        padding: 10px;
        border: 1px solid var(--fp3d-line);
        border-radius: 12px;
        background: rgba(8, 14, 28, 0.6);
      }
      .fp3d-tpl-group {
        display: grid;
        gap: 4px;
      }
      .fp3d-tpl-group h4 {
        margin: 0 0 4px;
        font-size: 12px;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: var(--fp3d-soft);
      }
      .fp3d-tpl-item {
        padding: 8px 10px;
        border: 1px solid transparent;
        border-radius: 8px;
        background: none;
        color: var(--fp3d-text);
        font: inherit;
        font-size: 14px;
        text-align: left;
        cursor: pointer;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .fp3d-tpl-item:hover {
        background: rgba(55, 224, 255, 0.08);
      }
      .fp3d-tpl-item[aria-current="true"] {
        background: rgba(55, 224, 255, 0.14);
        border-color: var(--fp3d-accent);
        font-weight: 600;
      }
      .fp3d-tpl-add {
        color: var(--fp3d-accent);
      }
      .fp3d-tpl-main {
        min-width: 0;
        display: grid;
        gap: 12px;
      }
      details.fp3d-tpl-use > summary {
        cursor: pointer;
        font-weight: 600;
      }
      details.fp3d-tpl-use[open] > summary {
        margin-bottom: 4px;
      }
      @media (max-width: 1000px) {
        .fp3d-tpl-layout {
          grid-template-columns: 1fr;
        }
        .fp3d-tpl-side {
          position: static;
          grid-template-columns: 1fr 1fr;
        }
      }
      /* the form on the left, the preview on the right (it stays in sight while the form scrolls) */
      .fp3d-tpl-split {
        display: grid;
        grid-template-columns: minmax(340px, 1fr) minmax(0, 1.3fr);
        gap: 16px;
        align-items: start;
      }
      .fp3d-tpl-split.fp3d-tpl-nopreview {
        grid-template-columns: minmax(0, 1fr) auto;
      }
      .fp3d-tpl-split > .fp3d-tpl-preview {
        order: 2;
      }
      .fp3d-tpl-split.fp3d-tpl-big > .fp3d-tpl-preview {
        order: 0;
      }
      /* large: the preview over the whole width, the form below it */
      .fp3d-tpl-split.fp3d-tpl-big {
        grid-template-columns: 1fr;
      }
      .fp3d-tpl-big .fp3d-tpl-preview {
        position: static;
      }
      .fp3d-tpl-preview {
        position: sticky;
        top: 0;
        display: grid;
        gap: 8px;
        z-index: 1;
      }
      .fp3d-tpl-preview .fp3d-tpl-row {
        flex-wrap: nowrap;
      }
      .fp3d-tpl-stage {
        position: relative;
        overflow: hidden;
        border-radius: 12px;
        border: 1px solid var(--fp3d-line);
      }
      .fp3d-tpl-screen {
        position: absolute;
        top: 0;
        left: 0;
        transform-origin: 0 0;
      }
      .fp3d-tpl-size {
        margin-left: auto;
        padding: 6px 8px;
        border-radius: 8px;
        border: 1px solid var(--fp3d-line);
        background: #0a1324;
        color: var(--fp3d-text);
        font: inherit;
        font-size: 13px;
      }
      /* the open list of a choice dark like the field, the floor headings readable (the browser draws them white) */
      select option,
      select optgroup {
        background: #0a1324;
        color: var(--fp3d-text);
      }
      select optgroup {
        color: var(--fp3d-accent);
        font-style: normal;
        font-weight: 600;
      }
      .fp3d-tpl-mode {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
      }
      .fp3d-tpl-warn {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
        margin-top: 4px;
        padding: 8px 10px;
        border-radius: 10px;
        border: 1px solid rgba(255, 170, 60, 0.55);
        color: #ffcf8a;
        font-size: 13px;
      }
      .fp3d-tpl-screen homeplan3d-card {
        display: block;
        height: 100%;
      }
      @media (max-width: 900px) {
        .fp3d-tpl-split,
        .fp3d-tpl-split.fp3d-tpl-nopreview {
          grid-template-columns: 1fr;
        }
        .fp3d-tpl-preview {
          position: static;
        }
      }
      /* the card editor follows Home Assistant's colours: here it takes NeonPlan's, fields dark and clear like the editor's */
      .fp3d-tpl-form {
        --primary-text-color: var(--fp3d-text);
        --secondary-text-color: var(--fp3d-soft);
        --divider-color: rgba(120, 190, 255, 0.35);
        --card-background-color: #0a1324;
        --primary-color: var(--fp3d-accent);
        --fp3d-field-hover: rgba(55, 224, 255, 0.08);
        color-scheme: dark;
      }
      .fp3d-tpl-open {
        display: grid;
        gap: 6px;
        padding-top: 10px;
        border-top: 1px solid var(--fp3d-line);
      }
      .fp3d-tpl-open ul {
        list-style: none;
        margin: 0;
        padding: 0;
        display: grid;
        gap: 6px;
      }
      .fp3d-tpl-open li {
        display: grid;
        grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr) auto auto auto;
        gap: 10px;
        align-items: center;
        padding: 8px 10px;
        border-radius: 10px;
        border: 1px solid var(--fp3d-line);
        font-size: 13px;
      }
      .fp3d-tpl-open li.fp3d-tpl-mine {
        border-color: var(--fp3d-accent);
      }
      .fp3d-tpl-dev {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .fp3d-tpl-old {
        color: #ffcf8a;
        font-size: 12px;
      }
      @media (max-width: 700px) {
        .fp3d-tpl-open li {
          grid-template-columns: 1fr auto;
        }
      }
      .fp3d-tpl-note {
        margin: 0;
        color: var(--fp3d-accent);
        font-size: 13px;
      }
      .fp3d-sub {
        color: var(--fp3d-soft);
        font-size: 13px;
      }
    `]};customElements.get("fp3d-card-templates")||customElements.define("fp3d-card-templates",Ua);function Au(r,t){let e=t.rot*Math.PI/180,n=Math.cos(e),i=Math.sin(e),o=s=>Math.round(s*1e3)/1e3;return[o(r[0]*n-r[1]*i+t.x),o(r[0]*i+r[1]*n+t.y)]}var Ru=.5,Cg={on:!1,x:0,y:0,rot:0},Ga=class extends ft{static properties={hass:{attribute:!1},plans:{attribute:!1},_buildings:{state:!0},_drag:{state:!0},_sel:{state:!0}};asked=new Set;constructor(){super(),this.plans=[],this._buildings=new Map,this._drag=null,this._sel=null}t(t,e){return vt(this.hass,t,e)}willUpdate(){for(let t of this.plans)this.asked.has(t.id)||!this.hass||(this.asked.add(t.id),hr(this.hass,t.id).then(e=>this._buildings=new Map(this._buildings).set(t.id,un(e.building)),()=>{}))}siteOf(t){return this._drag?.plan===t.id?this._drag.site:t.id===ut?{on:!0,x:0,y:0,rot:0}:t.site??Cg}shapes(t){let e=this._buildings.get(t.id);if(!e)return[];let n=this.siteOf(t);return e.floors.flatMap(i=>[...i.rooms.map(o=>o.points),...t.id===ut?(i.outdoor??[]).map(o=>o.points):[]]).map(i=>i.map(o=>Au(o,n)))}async save(t,e){await wi(this.hass,t,{site:e}),this.dispatchEvent(new CustomEvent("plans-changed",{bubbles:!0,composed:!0}))}firstPlace(t){let e=this.plans.filter(n=>n.id!==t.id&&this.siteOf(n).on).flatMap(n=>this.shapes(n).flat().map(i=>i[0]));return{on:!0,x:Math.ceil((e.length?Math.max(...e):0)+3),y:0,rot:0}}toPlan(t){let e=this.renderRoot.querySelector("svg"),n=e?.getScreenCTM();if(!e||!n)return null;let i=new DOMPoint(t.clientX,t.clientY).matrixTransform(n.inverse());return[i.x,i.y]}onDown(t,e){if(e.id===ut)return;let n=this.toPlan(t);if(!n)return;t.currentTarget.setPointerCapture?.(t.pointerId);let i=this.siteOf(e);this._sel=e.id,this._drag={plan:e.id,site:i,from:n,start:i}}onMove(t){let e=this._drag,n=e?this.toPlan(t):null;if(!e||!n)return;let i=o=>Math.round(o/Ru)*Ru;this._drag={...e,site:{...e.start,x:i(e.start.x+n[0]-e.from[0]),y:i(e.start.y+n[1]-e.from[1])}}}onUp(){let t=this._drag;t&&(this._drag=null,(t.site.x!==t.start.x||t.site.y!==t.start.y)&&this.save(t.plan,t.site))}render(){let t=this.plans.filter(a=>this.siteOf(a).on),e=t.flatMap(a=>this.shapes(a).flat()),n=e.map(a=>a[0]),i=e.map(a=>a[1]),o=4,s=e.length?[Math.min(...n)-o,Math.min(...i)-o,Math.max(...n)-Math.min(...n)+2*o,Math.max(...i)-Math.min(...i)+2*o]:[-10,-10,20,20];return m`<p class="fp3d-hint">${this.t("site_intro")}</p>
      <svg viewBox=${s.join(" ")} @pointermove=${a=>this.onMove(a)} @pointerup=${()=>this.onUp()} @pointercancel=${()=>this.onUp()}>
        ${t.map(a=>{let l=this.shapes(a),c=l.flat(),d=c.length?c.reduce((u,h)=>u+h[0],0)/c.length:0,p=c.length?c.reduce((u,h)=>u+h[1],0)/c.length:0;return z`<g class=${`b ${a.id===ut?"main":""} ${a.id===this._sel?"sel":""}`} @pointerdown=${u=>this.onDown(u,a)}>
            ${l.map(u=>z`<polygon points=${u.map(h=>h.join(",")).join(" ")}></polygon>`)}
            <text x=${d} y=${p} font-size=${Math.max(.6,s[2]/45)}>${Ae(a)} ${Re(this.hass,this.plans,a.id)}</text>
          </g>`})}
      </svg>
      <ul class="fp3d-site-list">
        ${this.plans.filter(a=>a.id!==ut).map(a=>{let l=this.siteOf(a);return m`<li class=${a.id===this._sel?"sel":""}>
              <label class="fp3d-site-on"
                ><input
                  type="checkbox"
                  .checked=${l.on}
                  @change=${c=>{let d=c.target.checked;this._sel=a.id,this.save(a.id,d?a.site?{...a.site,on:!0}:this.firstPlace(a):{...l,on:!1})}}
                />${Ae(a)} ${Re(this.hass,this.plans,a.id)}</label
              >
              ${l.on?m`<span class="fp3d-site-turn">
                    <button class="fp3d-btn" title=${this.t("site_turn_left")} @click=${()=>{this.save(a.id,{...l,rot:(l.rot+345)%360})}}>↺</button>
                    <span>${Math.round(l.rot)}°</span>
                    <button class="fp3d-btn" title=${this.t("site_turn_right")} @click=${()=>{this.save(a.id,{...l,rot:(l.rot+15)%360})}}>↻</button>
                    <button class="fp3d-btn" title=${this.t("site_turn_90")} @click=${()=>{this.save(a.id,{...l,rot:(l.rot+90)%360})}}>90°</button>
                  </span>`:m`<span class="fp3d-muted">${this.t("site_elsewhere")}</span>`}
            </li>`})}
      </ul>`}static styles=[Ft,Qt,wt`
      :host {
        display: grid;
        gap: 8px;
      }
      .fp3d-hint,
      .fp3d-muted {
        margin: 0;
        color: var(--fp3d-muted);
        font-size: 13px;
      }
      svg {
        width: 100%;
        height: 320px;
        border: 1px solid var(--fp3d-line);
        border-radius: 10px;
        background: rgba(255, 255, 255, 0.03);
        touch-action: none;
      }
      .b polygon {
        fill: rgba(127, 127, 127, 0.15);
        stroke: var(--fp3d-muted);
        stroke-width: 0.08;
      }
      .b:not(.main) {
        cursor: grab;
      }
      .b:not(.main) polygon {
        fill: rgba(0, 229, 255, 0.12);
        stroke: var(--fp3d-accent);
      }
      .b.sel polygon {
        fill: rgba(0, 229, 255, 0.3);
        stroke-width: 0.14;
      }
      text {
        fill: var(--fp3d-text);
        text-anchor: middle;
        dominant-baseline: middle;
        pointer-events: none;
      }
      .fp3d-site-list {
        display: grid;
        gap: 6px;
        margin: 0;
        padding: 0;
        list-style: none;
      }
      .fp3d-site-list li {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 6px 8px;
        border: 1px solid var(--fp3d-line);
        border-radius: 10px;
      }
      .fp3d-site-list li.sel {
        border-color: var(--fp3d-accent);
      }
      .fp3d-site-on {
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
      .fp3d-site-turn {
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }
    `]};customElements.get("fp3d-site-editor")||customElements.define("fp3d-site-editor",Ga);var Wg=["\u{1F3E0}","\u{1F3E1}","\u{1F3D8}\uFE0F","\u{1F3E2}","\u{1F3EC}","\u{1F3E8}","\u{1F3DA}\uFE0F","\u{1F6D6}","\u{1F3D5}\uFE0F","\u{1F3D6}\uFE0F","\u26F0\uFE0F","\u{1F333}","\u{1F697}","\u{1F527}","\u{1F434}","\u{1F414}","\u{1F3ED}","\u26EA"],Tu=30,qa=class extends ft{static properties={hass:{attribute:!1},plans:{attribute:!1},trash:{attribute:!1},current:{attribute:!1},locatePlan:{attribute:!1},_name:{state:!0},_from:{state:!0},_busy:{state:!0},_iconFor:{state:!0},_error:{state:!0}};constructor(){super(),this.plans=[],this.trash=[],this.current=ut,this.locatePlan=ut,this._name="",this._from="",this._busy=!1,this._iconFor=null,this._error=null}t(t,e){return vt(this.hass,t,e)}fire(t,e={}){this.dispatchEvent(new CustomEvent(t,{detail:e,bubbles:!0,composed:!0}))}async run(t){this._busy=!0,this._error=null;try{await t(),this.fire("plans-changed")}catch(e){this._error=String(e?.message??e)}finally{this._busy=!1}}async create(t){let e=this._name.trim()||this.t("plan_new_name",{n:this.plans.length+1}),n;if(t)try{n=Lo(await t.text())}catch(o){let s=o.message;this._error=s==="not_json"?this.t("import_error_not_json"):s==="not_plan"?this.t("import_error_not_plan"):s;return}let i=this._from&&this._from!=="file"?this._from:void 0;await this.run(async()=>{let o=await Yd(this.hass,e,{copyOf:i,building:n});this._name="",this._from="",this.fire("plan-pick",{plan:o})})}move(t,e){let n=this.plans.map(s=>s.id),i=n.indexOf(t),o=i+e;i<0||o<0||o>=n.length||([n[i],n[o]]=[n[o],n[i]],this.run(()=>Qd(this.hass,n)))}trashPlan(t){confirm(this.t("plan_delete_confirm",{name:Re(this.hass,this.plans,t.id),days:Tu}))&&this.run(async()=>{await Jd(this.hass,t.id),t.id===this.current&&this.fire("plan-pick",{plan:ut})})}daysLeft(t){let e=(t.deleted_at??Date.now()/1e3)+Tu*86400;return Math.max(0,Math.ceil((e-Date.now()/1e3)/86400))}render(){let t=e=>Re(this.hass,this.plans,e);return m`<div class="fp3d-pm">
      <p class="fp3d-hint">${this.t("plans_intro")}</p>
      <ul class="fp3d-pm-list">
        ${this.plans.map((e,n)=>m`<li class=${e.id===this.current?"fp3d-pm-current":""}>
            <button class="fp3d-pm-icon" title=${this.t("plan_icon")} @click=${()=>this._iconFor=this._iconFor===e.id?null:e.id}>${Ae(e)}</button>
            <input
              class="fp3d-pm-name"
              .value=${e.name??""}
              placeholder=${e.id===ut?this.t("plan_main"):""}
              maxlength="60"
              aria-label=${this.t("plan_name")}
              @change=${i=>{let o=i.target.value.trim();this.run(()=>wi(this.hass,e.id,{name:o||(e.id===ut?null:t(e.id))}))}}
            />
            <span class="fp3d-pm-size">${this.t("plan_size",{floors:e.floors,rooms:e.rooms})}${e.id===ut?"":m` · <code title=${this.t("plan_id_hint")}>${e.id}</code>`}</span>
            <span class="fp3d-pm-actions">
              <button class="fp3d-btn" title=${this.t("plan_up")} ?disabled=${n===0||this._busy} @click=${()=>this.move(e.id,-1)}>↑</button>
              <button class="fp3d-btn" title=${this.t("plan_down")} ?disabled=${n===this.plans.length-1||this._busy} @click=${()=>this.move(e.id,1)}>↓</button>
              ${e.id===this.current?m`<span class="fp3d-pm-open">${this.t("plan_shown")}</span>`:m`<button class="fp3d-btn" @click=${()=>this.fire("plan-pick",{plan:e.id})}>${this.t("plan_open")}</button>`}
              ${e.id===ut?m`<span class="fp3d-pm-main" title=${this.t("plan_main_keeps_hint")}>${this.t("plan_main_keeps")}</span>`:m`<button class="fp3d-btn fp3d-pm-del" title=${this.t("plan_delete")} ?disabled=${this._busy} @click=${()=>this.trashPlan(e)}>🗑</button>`}
            </span>
            ${this._iconFor===e.id?m`<div class="fp3d-pm-icons">
                  ${Wg.map(i=>m`<button
                      class="fp3d-btn"
                      aria-pressed=${Ae(e)===i}
                      @click=${()=>{this._iconFor=null,this.run(()=>wi(this.hass,e.id,{icon:i}))}}
                    >
                      ${i}
                    </button>`)}
                </div>`:b}
          </li>`)}
      </ul>

      <h4>${this.t("plan_new")}</h4>
      <div class="fp3d-pm-new">
        <input
          .value=${this._name}
          maxlength="60"
          placeholder=${this.t("plan_new_placeholder")}
          aria-label=${this.t("plan_name")}
          @input=${e=>this._name=e.target.value}
        />
        <select aria-label=${this.t("plan_from")} @change=${e=>this._from=e.target.value}>
          <option value="" ?selected=${this._from===""}>${this.t("plan_from_empty")}</option>
          ${this.plans.map(e=>m`<option value=${e.id} ?selected=${this._from===e.id}>${this.t("plan_from_copy",{name:t(e.id)})}</option>`)}
          <option value="file" ?selected=${this._from==="file"}>${this.t("plan_from_file")}</option>
        </select>
        ${this._from==="file"?m`<label class="fp3d-btn fp3d-primary"
              >${this.t("plan_create")}<input
                type="file"
                accept=".json,application/json"
                hidden
                ?disabled=${this._busy}
                @change=${e=>{let n=e.target,i=n.files?.[0];n.value="",i&&this.create(i)}}
            /></label>`:m`<button class="fp3d-btn fp3d-primary" ?disabled=${this._busy} @click=${()=>{this.create()}}>${this.t("plan_create")}</button>`}
      </div>
      ${this._error?m`<p class="fp3d-pm-error">${this._error}</p>`:b}

      ${this.plans.length>1?m`<h4>${this.t("plan_site")}</h4>
            <fp3d-site-editor .hass=${this.hass} .plans=${this.plans}></fp3d-site-editor>`:b}

      ${this.plans.length>1?m`<h4>${this.t("plan_locate")}</h4>
            <p class="fp3d-hint">${this.t("plan_locate_hint")}</p>
            <select
              aria-label=${this.t("plan_locate")}
              @change=${e=>{this.run(()=>Zd(this.hass,e.target.value))}}
            >
              ${this.plans.map(e=>m`<option value=${e.id} ?selected=${e.id===this.locatePlan}>${Ae(e)} ${t(e.id)}</option>`)}
            </select>`:b}

      ${this.trash.length?m`<h4>${this.t("plan_trash")}</h4>
            <ul class="fp3d-pm-list fp3d-pm-trash">
              ${this.trash.map(e=>m`<li>
                  <span class="fp3d-pm-icon">${Ae(e)}</span>
                  <span class="fp3d-pm-name">${e.name??"?"}</span>
                  <span class="fp3d-pm-size">${this.t("plan_trash_days",{n:this.daysLeft(e)})}</span>
                  <span class="fp3d-pm-actions"
                    ><button class="fp3d-btn" ?disabled=${this._busy} @click=${()=>{this.run(()=>Xd(this.hass,e.id))}}>${this.t("plan_restore")}</button></span
                  >
                </li>`)}
            </ul>`:b}
    </div>`}static styles=[Ft,Qt,wt`
      .fp3d-pm {
        display: grid;
        gap: 10px;
      }
      input,
      select {
        font: inherit;
        font-size: 14px;
        color: var(--fp3d-text);
        background: rgba(255, 255, 255, 0.04);
        border: 1px solid var(--fp3d-line);
        border-radius: 8px;
        padding: 7px 9px;
        min-width: 0;
      }
      .fp3d-hint {
        margin: 0;
        color: var(--fp3d-muted);
        font-size: 13px;
      }
      h4 {
        margin: 8px 0 0;
        font-size: 14px;
      }
      .fp3d-pm-list {
        display: grid;
        gap: 6px;
        margin: 0;
        padding: 0;
        list-style: none;
      }
      .fp3d-pm-list li {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
        padding: 6px 8px;
        border: 1px solid var(--fp3d-line);
        border-radius: 10px;
      }
      .fp3d-pm-current {
        border-color: var(--fp3d-accent) !important;
      }
      .fp3d-pm-icon {
        width: 36px;
        height: 36px;
        border: 0;
        border-radius: 8px;
        background: transparent;
        font-size: 20px;
        line-height: 36px;
        text-align: center;
        cursor: pointer;
      }
      .fp3d-pm-name {
        flex: 1;
        min-width: 120px;
      }
      .fp3d-pm-size {
        color: var(--fp3d-muted);
        font-size: 12px;
      }
      .fp3d-pm-actions {
        display: flex;
        gap: 4px;
        margin-left: auto;
      }
      .fp3d-pm-actions button {
        min-width: 34px;
        min-height: 32px;
      }
      .fp3d-pm-open {
        align-self: center;
        padding: 0 6px;
        color: var(--fp3d-accent);
        font-size: 12.5px;
      }
      .fp3d-pm-main {
        align-self: center;
        padding: 0 6px;
        color: var(--secondary-text-color, #8aa);
        font-size: 12.5px;
        cursor: help;
      }
      .fp3d-pm-icons {
        display: flex;
        flex-wrap: wrap;
        gap: 4px;
        width: 100%;
      }
      .fp3d-pm-icons button {
        width: 38px;
        height: 38px;
        font-size: 20px;
      }
      .fp3d-pm-icons button[aria-pressed="true"] {
        outline: 2px solid var(--fp3d-accent);
      }
      .fp3d-pm-new {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .fp3d-pm-new input {
        flex: 1;
        min-width: 160px;
      }
      .fp3d-pm-error {
        margin: 0;
        color: var(--fp3d-alert, #ff4d6d);
      }
    `]};customElements.get("fp3d-plan-manager")||customElements.define("fp3d-plan-manager",qa);var bs=10,Ng=-5,Fu=new Set(["vertex","room","device","opening","furniture","furnset","rotate","resize","outdoor","roofmove","roofcorner","roofvertex","outvertex","outbox","pipept","poolport","pooldev","pooljoint","solarmove","solarturn","cablept","holopt","roomlabel","bgmove","bgscale","bgrotate"]),zu=100,Ou=(r,t)=>{let e=((r+t)%360+360)%360;return e>180?e-360:e},Ya={base:["kitchen","sink","stove","dishwasher","sideboard","dresser","tv_board","nightstand","washbasin","washer","dryer","worktop","desk"],hang:["kitchen_wall","tv_wall","shelf","lamp_wall","radiator","ac_unit","led_strip"],tall:["kitchen_tall","fridge","wardrobe","tall_cabinet","shelf","coat_rack"],living:["sofa","armchair","bed","bunk_bed","bench","corner_bench","plant"],light:["lamp_wall","lamp_floor","led_strip","lamp_table"],switches:["wall_switch","wall_socket","wifi_ap","water_heater"]},Bg=new Set(["kitchen_wall","tv_wall","lamp_wall","shelf","led_strip","ac_unit"]),vs=new Set(["kitchen","kitchen_wall","kitchen_tall","sideboard","dresser","tv_board","worktop","wardrobe","tall_cabinet","shelf","desk"]),jg={kitchen:.15,kitchen_wall:.2,kitchen_tall:.3,sideboard:.4,dresser:.4,tv_board:.6,worktop:.1,wardrobe:.4,tall_cabinet:.3,shelf:.25,desk:.6},qi=10,k=r=>Math.round(r*1e3)/1e3,Qa=.06;function ve(r,t){r&&Object.assign(r,t)}function nl(r,t){if(r.length<3)return r.slice(1);let e=r[0],n=r[r.length-1],i=0,o=-1,s=Math.hypot(n.s-e.s,n.y-e.y)||1;for(let a=1;a<r.length-1;a++){let l=r[a],c=Math.abs((n.s-e.s)*(e.y-l.y)-(e.s-l.s)*(n.y-e.y))/s;c>i&&([i,o]=[c,a])}return i<=t||o<0?[]:[...nl(r.slice(0,o+1),t),r[o],...nl(r.slice(o),t)]}function Kg(r){if(r.length<2)return r;let t=s=>Math.round(s*20)/20,e=[{s:r[0].s,y:r[0].y}];for(let s=1;s<r.length;s++){let a=e[e.length-1],l=r[s],d=Math.abs(l.s-a.s)>=Math.abs(l.y-a.y)?{s:t(l.s),y:a.y}:{s:a.s,y:t(l.y)},p=e.length>1?e[e.length-2]:null;p&&(p.y===a.y&&d.y===a.y||p.s===a.s&&d.s===a.s)&&e.pop(),!(Math.hypot(d.s-e[e.length-1].s,d.y-e[e.length-1].y)<.08&&s<r.length-1)&&e.push(d)}let n=r[r.length-1],i=e[e.length-1];e.pop();let o=e[e.length-1];return o&&Math.abs(n.s-o.s)>=.08&&Math.abs(n.y-o.y)>=.08&&e.push(o.y===i.y||e.length<2?{s:t(n.s),y:o.y}:{s:o.s,y:t(n.y)}),e.push({s:n.s,y:n.y}),e}function Tn(r,t,e){let[n,,i]=ge(r,t,0,e);return[k(n),k(i)]}function Ja(r,t){let e=se(r,t),n=0;for(let i=1;i<e.length;i++)n+=Math.hypot(e[i][0]-e[i-1][0],e[i][1]-e[i-1][1],e[i][2]-e[i-1][2]);return n}var Hu={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},Ug=new Set(["parking","stairwell","rug","grid_point","waste_bin","mailbox","wall_switch","wall_socket","wifi_ap","water_heater"]);function Xa(r){let t=lt(r);return t?.family==="meter"&&(t.tags??[]).some(e=>/^(gas|water|wasser)$/i.test(e))}var Gg=r=>!0,il=null;typeof document<"u"&&document.addEventListener("pointerdown",r=>il=r.composedPath()[0]??null,!0);var ws=r=>r.target===r.currentTarget&&(il===null||il===r.currentTarget),ol=class extends ft{static properties={_shiftX:{state:!0},_shiftAll:{state:!0},_bgEdit:{state:!0},_bgRuler:{state:!0},_bgRulerLen:{state:!0},_bgLevel:{state:!0},_bgMap:{state:!0},_mapStartOff:{state:!0},_bgOpen:{state:!0},_shiftZ:{state:!0},hass:{attribute:!1},building:{attribute:!1},planId:{attribute:!1},plans:{attribute:!1},trash:{attribute:!1},locatePlan:{attribute:!1},narrow:{type:Boolean},packs:{attribute:!1},_preview:{state:!0},_doc:{state:!0},_doc3d:{state:!0},_split:{state:!0},_splitRatio:{state:!0},_backupBusy:{state:!0},_wall3d:{state:!0},_fx3d:{state:!0},_names3d:{state:!0},_style3d:{state:!0},_styleSel:{state:!0},_surrBusy:{state:!0},_surrError:{state:!0},_surrRadius:{state:!0},_sidePinned:{state:!0},_sideMin:{state:!0},_sideOpen:{state:!0},_floorId:{state:!0},_roomId:{state:!0},_vertex:{state:!0},_openingId:{state:!0},_furnitureId:{state:!0},_multi:{state:!0},_single:{state:!0},_multiMode:{state:!0},_deviceId:{state:!0},_deviceQuery:{state:!0},_devSource:{state:!0},_roofId:{state:!0},_solarId:{state:!0},_solarPick:{state:!0},_roofWinId:{state:!0},_energyNote:{state:!0},_placeHub:{state:!0},_cableId:{state:!0},_expanded:{state:!0},_notice:{state:!0},_history:{state:!0},_diag:{state:!0},_diagView:{state:!0},_diagBusy:{state:!0},_diagNote:{state:!0},_spots:{state:!0},_outdoorId:{state:!0},_wallId:{state:!0},_edgeHi:{state:!0},_wallView:{state:!0},_wallSel:{state:!0},_wallMulti:{state:!0},_wallSingle:{state:!0},_wallGap:{state:!0},_wallCat:{state:!0},_wallQuery:{state:!0},_wallFrame:{state:!0},_wallPicTick:{state:!0},_wallPick:{state:!0},_runMode:{state:!0},_techMode:{state:!0},_feedKind:{state:!0},_techAsk:{state:!0},_runDraft:{state:!0},_runSel:{state:!0},_conn:{state:!0},_jointPlace:{state:!0},_card:{state:!0},_cardJoin:{state:!0},_wallView3d:{state:!0},_ctx:{state:!0},_fixedHint:{state:!0},_phoneHint:{state:!0},_diagInvite:{state:!0},_floorMenu:{state:!0},_openingPreset:{state:!0},_measureLen:{state:!0},_packages:{state:!0},_rectSize:{state:!0},_tool:{state:!0},_toolMenu:{state:!0},_sideWidth:{state:!0},_moduleMsg:{state:!0},_settingsDialog:{state:!0},_settingsNav:{state:!0},_toolOpen:{state:!0},_viewMenu:{state:!0},_draft:{state:!0},_outdoorFree:{state:!0},_outdoorType:{state:!0},_poolShape:{state:!0},_pipeMode:{state:!0},_pipeDraft:{state:!0},_pipeId:{state:!0},_cursor:{state:!0},_guides:{state:!0},_view:{state:!0},_size:{state:!0},_images:{state:!0},_canUndo:{state:!0},_canRedo:{state:!0}};doc3dTimer;lastFurnTap=null;shiftHeld=!1;onShift=t=>{this.shiftHeld=t.shiftKey,t.key===" "&&(this.spaceHeld=!1)};spaceHeld=!1;onBlur=()=>this.spaceHeld=!1;kitPics=new Map;kitPicsAsked=new Set;cableCache=null;techPress=null;techStroke=null;wvZoom=null;wvTouch=new Map;wvPinch=null;wvTap=null;wvScale=1;techPick=!1;runDrag=null;runHover=null;jointDrag=null;fitDrag=null;runCtx3d=null;wall3dEl=null;wall3dKey="";liftRaf=0;lift=null;wallResize=null;wallDrag=null;wallPics=new Map;wallPicsAsked=new Set;diagInviteChecked=!1;fixedPan=!1;reframe3d=!1;pressTimer=0;pressStart=null;sideDrag=null;past=[];future=[];drag=null;pointers=new Map;pinch=null;fitted=!1;fittedView=null;resizeObserver;loadingImages=new Set;constructor(){super(),this.narrow=!1,this._floorId=null,this._roomId=null,this._vertex=null,this._openingId=null,this._furnitureId=null,this._multi=[],this._single=!1,this._multiMode=!1,this._deviceId=null,this._deviceQuery="",this._devSource="area",this._roofId=null,this._solarId=null,this._solarPick=!1,this._roofWinId=null,this._energyNote=null,this._placeHub=!1,this._cableId=null,this._expanded=new Set,this._notice=null,this._history=null,this._diag=null,this._diagView=!1,this._diagBusy=!1,this._diagNote="",this._spots=null,this._outdoorId=null,this._wallId=null,this._edgeHi=null,this._wallView=null,this._techMode=!1,this._feedKind=null,this._techAsk=null,this._wallSel=null,this._wallMulti=[],this._wallSingle=!1,this._wallGap=null,this._wallCat=null,this._wallQuery="",this._wallFrame=null,this._wallPicTick=0,this._wallPick=!1,this._runMode=null,this._runDraft=null,this._runSel=null,this._conn={from:"",vias:[],to:"",to2:""},this._jointPlace=null,this._card=null,this._cardJoin=null,this._wallView3d=(()=>{try{return localStorage.getItem("homeplan3d.wall3d")!=="0"}catch{return!0}})(),this._shiftX=0,this._shiftAll=!1,this._bgEdit=!1,this._bgRuler=null,this._bgRulerLen=0,this._bgLevel=null,this._bgMap=null,this._bgOpen=!1,this._shiftZ=0,this._floorMenu=!1,this._openingPreset="door",this._phoneHint=!0,this._diagInvite=!1,this._mapStartOff=!1;try{this._phoneHint=localStorage.getItem("homeplan3d.phoneHint")!=="0",this._mapStartOff=localStorage.getItem("homeplan3d.mapStart")==="0"}catch{}let t=!1;try{t=localStorage.getItem("homeplan3d.editor3d")==="1"}catch{}this._split=t,this._splitRatio=.55;try{let o=Number(localStorage.getItem("homeplan3d.editorSplit"));o>=20&&o<=80&&(this._splitRatio=o/100)}catch{}this._backupBusy=!1,this._wall3d="cut",this._style3d="neon",this._names3d=!0;try{localStorage.getItem("homeplan3d.walls3d")==="auto"&&(this._wall3d="auto"),this._fx3d=localStorage.getItem("homeplan3d.editor_fx")!=="0",this._names3d=localStorage.getItem("homeplan3d.editor_names")!=="0";let o=localStorage.getItem("homeplan3d.editor_style");this._style3d=Wd(o)?o:"neon"}catch{}this._doc3d=this._doc,this._sideOpen=!1;let e=!0;try{e=localStorage.getItem("homeplan3d.sidePinned")!=="0"}catch{}this._sidePinned=e;let n=!1;try{n=localStorage.getItem("homeplan3d.sideMin")==="1"}catch{}this._sideMin=n,this._preview=null,this._measureLen=3,this._packages=!1,this._rectSize=[4,3],this._tool="select",this._toolMenu=null;let i=320;try{i=Number(localStorage.getItem("homeplan3d.sideWidth"))||320}catch{}this._sideWidth=Math.min(640,Math.max(280,i)),this._moduleMsg=null,this._settingsDialog=null,this._settingsNav=!1,this._toolOpen=null,this._viewMenu=!1,this._draft=[],this._outdoorFree=!1,this._outdoorType="lawn",this._poolShape="rect",this._pipeMode=!1,this._pipeDraft=null,this._pipeId=null,this._cursor=null,this._guides={},this._view={scale:50,ox:40,oy:40},this._size={w:800,h:600},this._images={},this._canUndo=!1,this._canRedo=!1}t(t,e){return vt(this.hass,t,e)}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this.onKey),window.addEventListener("keyup",this.onShift),window.addEventListener("blur",this.onBlur)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("keydown",this.onKey),window.removeEventListener("keyup",this.onShift),window.removeEventListener("blur",this.onBlur),this.resizeObserver?.disconnect()}willUpdate(t){if(t.has("packs")&&Ms(this.packs??[]),(t.has("packs")||t.has("hass"))&&this.hass&&this.packs?.some(e=>e.module)&&va(this.hass,this.packs).then(()=>this.requestUpdate()),t.has("_doc")&&Rl(this._doc),t.has("_doc")&&(this._split||this._wallView)&&this.queue3d(),(t.has("_split")&&this._split||t.has("_wallView")&&this._wallView)&&(this._doc3d=this._doc),t.has("_runDraft")&&this._wallView&&(this._doc3d=this.docWithDraft()),t.has("_tool")&&this.houseTool&&!this._split&&!this.narrow&&(this._split=!0),t.has("_tool")&&(this.houseTool||t.get("_tool")==="roof"||t.get("_tool")==="energy")&&(this.reframe3d=!0),t.has("planId")&&t.get("planId")!==void 0&&(this.past=[],this.future=[],this._canUndo=!1,this._canRedo=!1,this._floorId=null,this._roomId=null,this._history=null,this.fitted=!1),t.has("building")&&this.building!==this._doc){this._doc=this.building,this._doc3d=this.building;let e=this._doc.settings.editor_floor;this._floorId===null&&e&&this._doc.floors.some(n=>n.id===e)&&(this._floorId=e),this._doc.floors.some(n=>n.id===this._floorId)||(this._floorId=this._doc.floors[0]?.id??null),this.floor?.rooms.some(n=>n.id===this._roomId)||(this._roomId=null)}pn("editor",this._doc?.settings.items)}firstUpdated(){let t=this.renderRoot.querySelector(".fp3d-canvas-wrap");this.resizeObserver=new ResizeObserver(()=>{this._size={w:t.clientWidth,h:t.clientHeight},(!this.fitted||this._view===this.fittedView)&&this._size.w>0&&(this.fitted=!0,this.fit())}),this.resizeObserver.observe(t)}queue3d(){clearTimeout(this.doc3dTimer),this.doc3dTimer=setTimeout(()=>this._doc3d=this.docWithDraft(),150)}onSplitDown(t){let e=t.currentTarget.parentElement,n=t.currentTarget;n.setPointerCapture(t.pointerId);let i=e.getBoundingClientRect(),o=a=>{this._splitRatio=Math.min(.8,Math.max(.2,(a.clientX-i.left)/i.width))},s=()=>{n.removeEventListener("pointermove",o),n.removeEventListener("pointerup",s),n.removeEventListener("pointercancel",s);try{localStorage.setItem("homeplan3d.editorSplit",String(Math.round(this._splitRatio*100)))}catch{}};n.addEventListener("pointermove",o),n.addEventListener("pointerup",s),n.addEventListener("pointercancel",s),t.preventDefault()}toggleSplit(){this._split=!this._split;try{localStorage.setItem("homeplan3d.editor3d",this._split?"1":"0")}catch{}}onFurnitureMoved3d(t){let{id:e,x:n,z:i}=t.detail,o=this._doc.settings.wall_interior,s=this._wallView?this.wallSelection():this._furnitureId?this.selection():[],a=s.includes(e)&&s.length>1?s:[];if(a.length){let l=this.floor?.furniture.find(u=>u.id===e);if(!l||a.some(u=>this.isFixedItem("furniture",u)))return;let c=k(n-l.x),d=k(i-l.z),p=new Set(a);this.change((u,h)=>{for(let f of h.furniture)p.has(f.id)&&Object.assign(f,{x:k(f.x+c),z:k(f.z+d)})});return}this.change(l=>{for(let c of l.floors){let d=c.furniture.find(w=>w.id===e);if(!d)continue;let[p,u]=xr(c,d.x,d.z,n,i),[h,f]=kr(c,d,p,u,o),_=Si(c,d,o),v=_?Math.hypot(_.x-d.x,_.z-d.z):1/0;Object.assign(d,{x:h,z:f});let g=Si(c,d,o);g&&Math.hypot(g.x-h,g.z-f)<=v+.01&&Object.assign(d,g)}})}onDeviceMoved3d(t){let{id:e,x:n,z:i}=t.detail;this.change(o=>{for(let s of o.floors){let a=s.placements.find(d=>d.entity_id===e);if(!a)continue;let[l,c]=xr(s,a.x,a.z,n,i);Object.assign(a,{x:l,z:c})}})}render3dBar(){if(!this.isAdmin)return b;let t=this.furnitureItem,e=this.device;if(t){let n=ke(t),i=(o,s,a=.05)=>m`<label class="fp3d-3d-size" title=${this.t(`size_${o}`)}
        >${s}
        <input
          type=${this.unit==="imperial"?"text":"number"}
          inputmode="decimal"
          step="0.05"
          min=${a}
          .value=${this.unit==="imperial"?xn(t[o]):String(Math.round(t[o]*100)/100)}
          @change=${l=>{let c=this.readLen(l.target.value);c!==null&&c>=a&&this.updateFurniture({[o]:Math.round(c*1e3)/1e3})}}
        />
      </label>`;return m`<div class="fp3d-3d-bar">
        <span>${Ce(this.hass,t.type)}</span>
        ${i("w",this.t("size_short_w"))} ${i("d",this.t("size_short_d"))} ${i("h",this.t("size_short_h"))}
        ${n?m`<label class="fp3d-3d-size" title=${this.t("mount_height")}
              >↕
              <input
                type=${this.unit==="imperial"?"text":"number"}
                inputmode="decimal"
                step="0.05"
                min=${this.minMountY(t)}
                .value=${this.unit==="imperial"?xn(t.mount_y??Vt(this.floor,t)):String(Math.round((t.mount_y??Vt(this.floor,t))*100)/100)}
                @change=${o=>{let s=this.readLen(o.target.value);s!==null&&s>=this.minMountY(t)&&this.updateFurniture({mount_y:Math.round(Math.min(bs,s)*1e3)/1e3})}}
              />
            </label>`:b}
        <button class="fp3d-chip" @click=${()=>this.rotateFurniture(-45)}>↺ 45°</button>
        <button class="fp3d-chip" @click=${()=>this.rotateFurniture(45)}>↻ 45°</button>
        ${this.fixButton("furniture",t.id)}
        <button class="fp3d-chip fp3d-danger-chip" @click=${()=>this.deleteFurniture()}>${this.t("delete")}</button>
      </div>`}if(e){let n=ot(e.entity_id),i=n==="light",o=n?_o(n,this.floor?.height??2.5,i?e.mount??"ceiling":null):1;return m`<div class="fp3d-3d-bar">
        <span>${ht(this.hass,e.entity_id)}</span>
        ${i?m`<select class="fp3d-3d-select" title=${this.t("lamp_mount")} @change=${s=>this.updateDevice({mount:s.target.value,y:null})}>
              ${["ceiling","floor","table","wall"].map(s=>m`<option value=${s} ?selected=${s===(e.mount??"ceiling")}>${this.t(`lamp_${s}`)}</option>`)}
            </select>`:b}
        <label class="fp3d-3d-size" title=${this.t("marker_height")}
          >${this.t("size_short_h")}
          <input
            type="number"
            inputmode="decimal"
            step="0.05"
            min="0"
            .value=${String(Math.round((e.y??o)*100)/100)}
            @change=${s=>{let a=parseFloat(s.target.value.replace(",","."));Number.isFinite(a)&&a>=0&&this.updateDevice({y:Math.round(a*1e3)/1e3})}}
          />
        </label>
        <button class="fp3d-chip" @click=${()=>this.updateDevice({rotation:(((e.rotation??0)-45)%360+360)%360})}>↺ 45°</button>
        <button class="fp3d-chip" @click=${()=>this.updateDevice({rotation:((e.rotation??0)+45)%360%360})}>↻ 45°</button>
        ${this.fixButton("device",e.entity_id)}
        <button class="fp3d-chip fp3d-danger-chip" @click=${()=>this.deleteItem("device",e.entity_id)}>${this.t("delete")}</button>
      </div>`}return b}grab3d=null;surfaceGrabber={start:t=>this.grab3dStart(t),move:t=>this.grab3dMove(t),end:()=>{let t=this.grab3d;this.grab3d=null,t?.moved&&this.pushHistory(t.base)}};grab3dStart(t){let e=this._doc,n=xt(e),i=null,o=(a,l,c,d,p=!1)=>{if(!c||p)return;let u=oa(c,t.o,t.d);!u||!th(c,d,u.u,u.s)||i&&i.t<=u.t||(i={id:a,win:l,t:u.t,du:u.u-d.u,ds:u.s-d.v})};if(this._tool==="energy")for(let a of e.settings.roof.solar??[])o(a.id,!1,qt(e,a,n),a,!!a.locked);if(this._tool==="roof")for(let a of e.settings.roof.windows??[])o(a.id,!0,n.find(l=>l.key===a.face)??null,Xn(a),!!a.locked);if(!i)return!1;let s=i;return this.grab3d={id:s.id,win:s.win,du:s.du,ds:s.ds,base:e,moved:!1},s.win?this._roofWinId=s.id:this.selectSolar(s.id),!0}grab3dMove(t){let e=this.grab3d;if(!e)return;let n=e.base,i=e.win?n.settings.roof.windows?.find(h=>h.id===e.id):void 0,o=e.win?i?Xn(i):void 0:n.settings.roof.solar?.find(h=>h.id===e.id);if(!o)return;let s=qt(n,o),a=s?.unbounded?[s]:e.win?xt(n):[...xt(n),...Ee(n)],l=null;for(let h of a){let f=oa(h,t.o,t.d);f&&Zp(h,f.u,f.s)&&(!l||f.t<l.t)&&(l={face:h,...f})}if(!l)return;let c=l.face,d=.05,p=h=>k(Math.round(h/d)*d),u=Jn(c,{...o,face:c.key,u:p(l.u-e.du),v:p(l.s-e.ds),tilt:c.flat?o.tilt??15:o.tilt});e.moved=!0,this.change(h=>{if(e.win){let _=h.settings.roof.windows?.find(v=>v.id===e.id);_&&Object.assign(_,{face:c.key,...u});return}let f=h.settings.roof.solar?.find(_=>_.id===e.id);f&&Object.assign(f,{face:c.key,...u},c.flat&&f.tilt==null?{tilt:15}:{})},e.base,!1)}get houseTool(){return this._tool==="roof"||this._tool==="energy"}showWallColours(){_i(this._style3d)?.natural||(this.setStyle3d("cozy"),this._notice=this.t("wall_colors_shown"))}setStyle3d(t){this._style3d=t;try{localStorage.setItem("homeplan3d.editor_style",t)}catch{}}setNames3d(t){this._names3d=t;try{localStorage.setItem("homeplan3d.editor_names",t?"1":"0")}catch{}}setFx3d(t){this._fx3d=t;try{localStorage.setItem("homeplan3d.editor_fx",t?"1":"0")}catch{}}render3d(){return dr(this._doc.settings.styles_custom),m`<div class="fp3d-editor-3d">
      ${this.houseTool?b:m`<div class="fp3d-seg fp3d-3d-walls">
            <button aria-pressed=${this._wall3d==="auto"} @click=${()=>this.setWall3d("auto")}>${this.t("walls_auto")}</button>
            <button aria-pressed=${this._wall3d==="cut"} @click=${()=>this.setWall3d("cut")}>${this.t("walls_cut")}</button>
            <button class="fp3d-fx3d" aria-pressed=${this._fx3d} title=${this.t("fx3d_hint")} @click=${()=>this.setFx3d(!this._fx3d)}>${this.t("fx3d")}</button>
            <button class="fp3d-fx3d" aria-pressed=${this._names3d} title=${this.t("names3d_hint")} @click=${()=>this.setNames3d(!this._names3d)}>${this.t("names3d")}</button>
            <select class="fp3d-style3d" title=${this.t("style")} aria-label=${this.t("style")} @change=${t=>this.setStyle3d(t.target.value)}>
              ${Ro(t=>this.t(t),this._style3d,{auto:!0,house:!0})}
            </select>
          </div>`}
      ${this.render3dBar()}
      <fp3d-view3d
              .walkable=${!1}
        .pivotMark=${!0}
        .hass=${this.hass}
        .building=${this._doc3d}
        .floorId=${this.houseTool?null:this._floorId}
        .roomId=${null}
        .wallMode=${this.houseTool?"auto":this._wall3d}
        .explode=${!1}
        .weather=${this._fx3d}
        .petsOn=${this._fx3d}
        .ghostOn=${this._fx3d}
        .sunFx=${this._fx3d}
        .keepRoof=${this._tool==="roof"||this._tool==="energy"}
        .markerMode=${"important"}
        .heatMode=${"none"}
        .theme=${this._style3d}
        .packs=${this.packs}
        .showEnergy=${!1}
        .holograms=${this._tool==="energy"?!0:null}
        .flows=${!1}
        ?furnish=${this.isAdmin}
        .surfaceGrab=${this.isAdmin&&this.houseTool?this.surfaceGrabber:null}
        .furnishTypes=${this._tool==="energy"?Fe:this._tool==="roof"?[]:null}
        .selectedFurniture=${this._furnitureId}
        .selectedDevice=${this._deviceId}
        .quality=${"auto"}
        .floorThumbs=${!1}
        .roomLabels=${this._names3d}
        .floorStack=${this.houseTool?"stacked":"single"}
        .panelOpen=${!1}
        .alerts=${!1}
        .scenes=${!1}
        @furniture-select=${t=>{t.detail.id?this.selectFrom3d("furniture",t.detail.id):this._furnitureId&&this.selectFrom3d("furniture",null)}}
        @furniture-move=${this.onFurnitureMoved3d}
        @device-select=${t=>{t.detail.id?this.selectFrom3d("device",t.detail.id):this._deviceId&&this.selectFrom3d("device",null)}}
        @device-move=${this.onDeviceMoved3d}
        @floor-tap=${t=>{t.detail.floorId&&(this._floorId=t.detail.floorId),this._sideOpen=!1}}
        @room-tap=${t=>{t.detail.floorId&&(this._floorId=t.detail.floorId),t.detail.roomId?this.selectFrom3d("room",t.detail.roomId):this._sideOpen=!1}}
      ></fp3d-view3d>
    </div>`}setWall3d(t){this._wall3d=t;try{localStorage.setItem("homeplan3d.walls3d",t)}catch{}}checkDiagInvite(){if(!(this.diagInviteChecked||!this.hass||!this.isAdmin)){this.diagInviteChecked=!0;try{if(localStorage.getItem("homeplan3d.diagInvite")==="0")return}catch{return}ur(this.hass).then(t=>this._diagInvite=!t.enabled).catch(()=>{})}}closeDiagInvite(){this._diagInvite=!1;try{localStorage.setItem("homeplan3d.diagInvite","0")}catch{}}updated(){if(this.checkDiagInvite(),this._settingsDialog)for(let n of this.renderRoot.querySelectorAll(".fp3d-dialog details"))n.open=!0;let t=this._preview?this.renderRoot.querySelector(".fp3d-preview"):null;if(t&&this._preview){let n=t.getBoundingClientRect(),i=n.left-this._preview.left,o=n.top-this._preview.top;(Math.abs(i)>1||Math.abs(o)>1)&&(t.style.left=`${parseFloat(t.style.left)-i}px`,t.style.top=`${parseFloat(t.style.top)-o}px`)}for(let n of this.renderRoot.querySelectorAll("select option[selected]"))n.selected||(n.selected=!0);this.reframe3d&&(this.reframe3d=!1,setTimeout(()=>this.renderRoot.querySelector("fp3d-view3d")?.resetView(),250));let e=this.floor?.background;if(e&&!this._images[e.image_id]&&!this.loadingImages.has(e.image_id)&&this.loadImage(e.image_id),this.furnitureItem?.pictures)for(let n of this.storedPictures())!this._images[n]&&!this.loadingImages.has(n)&&this.loadImage(n)}get floor(){return this._doc?.floors.find(t=>t.id===this._floorId)}get room(){return this.floor?.rooms.find(t=>t.id===this._roomId)}get isAdmin(){return this.hass?.user?.is_admin??!0}setDoc(t,e=this._doc){e&&(this.past.push(JSON.stringify(e)),this.past.length>zu&&this.past.shift(),this.future=[]),this._doc=t,fp(t),this._canUndo=this.past.length>0,this._canRedo=this.future.length>0,this.dispatchEvent(new CustomEvent("building-changed",{detail:{building:t},bubbles:!0,composed:!0}))}change(t,e=this._doc,n=!0){let i=structuredClone(e),o=i.floors.find(s=>s.id===this._floorId);!o&&this._floorId||(t(i,o),td(i,e),this.setDoc(i,n?e:null))}undo(){let t=this.past.pop();t&&(this.future.push(JSON.stringify(this._doc)),this.restore(JSON.parse(t)))}redo(){let t=this.future.pop();t&&(this.past.push(JSON.stringify(this._doc)),this.restore(JSON.parse(t)))}restore(t){this._doc=t,t.floors.some(e=>e.id===this._floorId)||(this._floorId=t.floors[0]?.id??null),this.floor?.rooms.some(e=>e.id===this._roomId)||(this._roomId=null),this._vertex=null,this._canUndo=this.past.length>0,this._canRedo=this.future.length>0,this.dispatchEvent(new CustomEvent("building-changed",{detail:{building:t},bubbles:!0,composed:!0}))}toScreen(t){let{scale:e,ox:n,oy:i}=this._view;return[t[0]*e+n,t[1]*e+i]}toWorld(t,e){let{scale:n,ox:i,oy:o}=this._view;return[(t-i)/n,(e-o)/n]}localPoint(t){let e=this.renderRoot.querySelector("svg").getBoundingClientRect();return[t.clientX-e.left,t.clientY-e.top]}fit(){let t=this.floor?.rooms.flatMap(a=>a.points)??[];if(this._tool==="outdoor"||this._tool==="pool")for(let a of this.floor?.outdoor??[])t.push(...a.points);if(this._tool==="roof")for(let a of this._doc.settings.roof.sections??[])t.push([a.x0,a.z0],[a.x1,a.z1]);!t.length&&this.floor?.id===Ci(this._doc)&&t.push(...ss(this._doc)??[]);let e=t.length?zt(t):{x0:0,z0:0,x1:10,z1:8},n=1.5,i=e.x1-e.x0+2*n,o=e.z1-e.z0+2*n,s=Math.max(8,Math.min(400,Math.min(this._size.w/i,this._size.h/o)));this._view={scale:s,ox:this._size.w/2-(e.x0+e.x1)/2*s,oy:this._size.h/2-(e.z0+e.z1)/2*s},this.fittedView=this._view}showPoint(t,e){let n=Math.max(this._view.scale,70);this._view={scale:n,ox:this._size.w/2-t*n,oy:this._size.h/2-e*n}}zoomAt(t,e,n){let{scale:i,ox:o,oy:s}=this._view,a=Math.max(8,Math.min(600,i*t)),l=a/i;this._view={scale:a,ox:e-(e-o)*l,oy:n-(n-s)*l}}snap(t,e,n=!1){if(this._guides={},n)return t;let i=qi/this._view.scale,o=this.floor?.rooms??[],s=[];for(let f of o)f.points.forEach((_,v)=>{e&&f.id===e.roomId&&(e.index===void 0||e.index===v)||s.push(_)});this.floor&&fa(this._doc,this.floor)&&s.push(...ma(this._doc));let a=null,l=i;for(let f of s){let _=Math.hypot(f[0]-t[0],f[1]-t[1]);_<l&&(l=_,a=f)}if(a)return this._guides={point:a},[a[0],a[1]];for(let f of o)if(!(e&&f.id===e.roomId))for(let _=0;_<f.points.length;_++){let v=f.points[_],g=f.points[(_+1)%f.points.length],w=g[0]-v[0],y=g[1]-v[1],x=w*w+y*y;if(x<1e-9)continue;let M=((t[0]-v[0])*w+(t[1]-v[1])*y)/x;if(M<=0||M>=1)continue;let I=[v[0]+M*w,v[1]+M*y],$=Math.hypot(I[0]-t[0],I[1]-t[1]),A=this._doc.settings.grid;Math.abs(y)<1e-9&&(I[0]=Math.min(Math.max(Math.round(I[0]/A)*A,Math.min(v[0],g[0])),Math.max(v[0],g[0]))),Math.abs(w)<1e-9&&(I[1]=Math.min(Math.max(Math.round(I[1]/A)*A,Math.min(v[1],g[1])),Math.max(v[1],g[1]))),$<l&&(l=$,a=I)}if(a)return this._guides={point:a},[k(a[0]),k(a[1])];let c=this._doc.settings.grid,d=[k(Math.round(t[0]/c)*c),k(Math.round(t[1]/c)*c)],p=i,u=i,h={};for(let f of s)Math.abs(f[0]-t[0])<p&&(p=Math.abs(f[0]-t[0]),d[0]=f[0],h.x=f[0]),Math.abs(f[1]-t[1])<u&&(u=Math.abs(f[1]-t[1]),d[1]=f[1],h.z=f[1]);return this._guides=h,d}onPointerDown(t){if(this._ctx=null,this._fixedHint=!1,this.fixedPan=!1,this.pointerDown(t),this.pointers.size!==1){clearTimeout(this.pressTimer);return}if(this.guardFixed(this.localPoint(t)),clearTimeout(this.pressTimer),this.pressStart=null,t.pointerType==="touch"&&(this._tool==="select"||this._tool==="furniture")){let e=this.localPoint(t),n=t.target;this.pressStart=e,this.pressTimer=window.setTimeout(()=>{let i=this.drag;i&&"moved"in i&&i.moved||(this.drag=null,this.openContext(n,e))},550)}}guardFixed(t){let e=this.drag;if(!e)return;let n=null;e.kind==="vertex"||e.kind==="room"?n=["room",e.roomId]:e.kind==="device"||e.kind==="aim"?n=["device",e.entityId]:e.kind==="opening"?n=["opening",e.id]:e.kind==="furniture"||e.kind==="rotate"||e.kind==="resize"?n=["furniture",e.id]:e.kind==="furnset"?n=["furniture",e.ids.find(i=>this.isFixedItem("furniture",i))??e.ids[0]]:e.kind==="wallmove"?n=["wall",e.id]:e.kind==="outdoor"&&(n=["outdoor",e.id]),!(!n||!this.isFixedItem(...n))&&("moved"in e&&e.moved&&"base"in e&&this.restoreLive(e.base),n[0]==="device"&&this._deviceId!==n[1]&&this.selectItem("device",n[1]),this.drag={kind:"pan",last:t},this.fixedPan=!0)}pointerDown(t){t.currentTarget.setPointerCapture(t.pointerId);let n=this.localPoint(t);if(this.pointers.set(t.pointerId,n),this.pointers.size===2){this.drag&&Fu.has(this.drag.kind)&&"moved"in this.drag&&this.drag.moved&&"base"in this.drag&&this.restoreLive(this.drag.base),this.drag=null,this.pinch=this.pinchState();return}if(this.pointers.size>2)return;if(t.button===1||t.button===2||!this.floor||this.spaceHeld&&t.pointerType==="mouse"){t.button===2&&(this.rightPress={at:n,target:t.target,moved:!1}),this.drag={kind:"pan",last:n};return}let i=this.toWorld(...n),o=t.target;if(this._wallPick){this.pickWall(i);return}if(this._bgLevel&&this.isAdmin&&this.floor?.background){let $=[...this._bgLevel,i];$.length<2?this._bgLevel=$:this.applyBgLevel($[0],$[1]);return}if(this._bgMap&&this.isAdmin&&this.floor?.background){let $=[...this._bgMap,this._bgMap.length<2?i:this.nearMapCorner(i)];$.length<4?this._bgMap=$:this.applyBgMap($);return}if(this.bgHandles()&&this.floor.background&&o.closest("[data-bg-rotate]")){let $=this.floor.background,A=this._images[$.image_id],H=$.width*(A?.aspect??1),E=[$.x+$.width/2,$.z+H/2];this.drag={kind:"bgrotate",base:this._doc,moved:!1,start:Math.atan2(i[1]-E[1],i[0]-E[0]),rot:$.rotation??0};return}if(this._bgRuler&&this._bgRuler.length<2&&this.isAdmin&&this.floor?.background){this._bgRuler=[...this._bgRuler,i];return}if(this.bgHandles()&&this.floor.background&&!this._bgEdit&&(o.closest("[data-bg-handle]")||o.closest("[data-bg]"))){let $=this.floor.background;this.drag=o.closest("[data-bg-handle]")?{kind:"bgscale",base:this._doc,moved:!1}:{kind:"bgmove",start:i,bx:$.x,bz:$.z,base:this._doc,moved:!1};return}if(this._bgEdit&&this.isAdmin&&this.floor?.background){let $=this.floor.background;if(o.closest("[data-bg-handle]")){this.drag={kind:"bgscale",base:this._doc,moved:!1};return}if(o.closest("[data-bg]")){this.drag={kind:"bgmove",start:i,bx:$.x,bz:$.z,base:this._doc,moved:!1};return}this._bgEdit=!1}if(this._tool==="wall"){let $=this.snap(i,void 0,t.altKey);this.drag={kind:"freewall",start:$,end:$};return}if(this._tool==="pool"&&this.poolDown(t,o,i,n))return;if(this._tool==="roof"||this._tool==="energy"){if(this._tool==="energy"&&this._placeHub){if(this._placeHub=!1,this.isAdmin&&this._floorId){let T=this._doc.settings.grid,[O,W]=i.map(L=>k(Math.round(L/T)*T));this.setEnergy({meter:{floor_id:this._floorId,x:O,z:W},hub_point:!0})}this.drag={kind:"pan",last:n};return}let $=o.closest("[data-roof-corner]")?.getAttribute("data-roof-corner"),A=o.closest("[data-roof-vertex]")?.getAttribute("data-roof-vertex"),H=o.closest("[data-roof]")?.getAttribute("data-roof"),E=this._tool==="energy"?o.closest("[data-energy-device]")?.getAttribute("data-energy-device"):null;if(E){this._solarId=null,this.selectItem("furniture",E),this.drag=this.isAdmin?{kind:"furniture",id:E,start:i,startScreen:n,base:this._doc,moved:!1}:{kind:"pan",last:n};return}if(this._tool==="energy"&&o.closest("[data-holo-pt]")){this.drag=this.isAdmin?{kind:"holopt",base:this._doc,moved:!1}:{kind:"pan",last:n};return}if(this._tool==="energy"){let T=o.closest("[data-cable-pt]")?.getAttribute("data-cable-pt"),O=U=>!!this._doc.settings.roof.cables?.find(G=>G.id===U)?.locked;if(T&&this.isAdmin&&!O(T.slice(0,T.lastIndexOf(":")))){let U=T.lastIndexOf(":"),G=T.slice(0,U),j=Number(T.slice(U+1));if(this.doubleTap(t,`cable:${T}`)){this.change(Y=>{let X=Y.settings.roof.cables?.find(K=>K.id===G);X&&X.points.length>1&&X.points.splice(j,1)}),this.drag={kind:"pan",last:n};return}this.drag={kind:"cablept",id:G,index:j,base:this._doc,moved:!1};return}let W=o.closest("[data-cable-line]")?.getAttribute("data-cable-line");if(W&&this.isAdmin&&!O(W)){let U=Number(o.closest("[data-cable-line]")?.getAttribute("data-cable-seg")??0),G=this._doc;this.change(j=>{let Y=j.settings.roof.cables?.find(X=>X.id===W);Y&&Y.points.splice(U,0,[k(i[0]),k(i[1])])}),this.drag={kind:"cablept",id:W,index:U,base:G,moved:!0};return}let L=o.closest("[data-cable]")?.getAttribute("data-cable");if(L){if(this._cableId=L,this.isAdmin&&this._floorId&&!this._doc.settings.roof.cables?.some(U=>U.id===L)){let U=this._doc;this.layCable(L);let G=this._doc.settings.roof.cables?.find(Y=>Y.id===L),j=this.cableSegments().filter(Y=>Y.key===L);if(G&&j.length){let Y=[[j[0].a[0],j[0].a[2]],...G.points,[j[j.length-1].b[0],j[j.length-1].b[2]]],X=0,K=1/0;for(let st=0;st+1<Y.length;st++){let St=qg(i,Y[st],Y[st+1]);St<K&&(K=St,X=st)}this.change(st=>{let St=st.settings.roof.cables?.find(We=>We.id===L);St&&St.points.splice(X,0,[k(i[0]),k(i[1])])}),this.drag={kind:"cablept",id:L,index:X,base:U,moved:!0};return}}this.drag={kind:"pan",last:n};return}}let D=this._tool==="energy"?o.closest("[data-solar]")?.getAttribute("data-solar"):null,S=this._tool==="energy"?o.closest("[data-solar-turn]")?.getAttribute("data-solar-turn"):null;if(S&&this.isAdmin){this.drag={kind:"solarturn",id:S,base:this._doc,moved:!1};return}if(D){let T=o.closest("[data-cell]")?.getAttribute("data-cell");if(this._solarPick&&D===this._solarId&&T&&this.isAdmin){this.toggleSolarCell(T),this.drag={kind:"pan",last:n};return}D!==this._solarId&&(this._solarPick=!1),this._solarId=D,this._roofId=null;let O=this._doc.settings.roof.solar?.find(G=>G.id===D),W=O?qt(this._doc,O)??void 0:void 0,L=W?this.faceHit(W,i):null,U=O&&L?{du:L.u-O.u,ds:Number.isNaN(L.s)?0:L.s-O.v}:null;this.drag=this.isAdmin&&!O?.locked?{kind:"solarmove",id:D,start:i,startScreen:n,base:this._doc,moved:!1,grab:U}:{kind:"pan",last:n};return}let R=this._tool==="roof"?o.closest("[data-roofwin]")?.getAttribute("data-roofwin"):null;if(R){this._roofWinId=R,this._roofId=null;let T=this._doc.settings.roof.windows?.find(U=>U.id===R),O=T?xt(this._doc).find(U=>U.key===T.face):void 0,W=O?Qo(O,i):null,L=T&&W?{du:W.u-T.u,ds:W.s-T.v}:null;this.drag=this.isAdmin&&!T?.locked?{kind:"solarmove",id:R,start:i,startScreen:n,base:this._doc,moved:!1,grab:L,win:!0}:{kind:"pan",last:n};return}this._tool==="roof"&&(this._roofWinId=null);let C=this._tool==="energy"?o.closest(".fp3d-energy-item")?.getAttribute("data-furniture"):null;if(C){this._solarId=null,this.selectItem("furniture",C),this.drag=this.isAdmin?{kind:"furniture",id:C,start:i,startScreen:n,base:this._doc,moved:!1}:{kind:"pan",last:n};return}if(this._tool==="energy"){this.selectItem("furniture",null),this._solarId=null,this.drag={kind:"pan",last:n};return}if(A&&this.isAdmin){let[T,O]=A.split(":");this.drag={kind:"roofvertex",id:T,index:Number(O),base:this._doc,moved:!1}}else if($&&this.isAdmin){let[T,O,W]=$.split(":");this.drag={kind:"roofcorner",id:T,corner:[O==="1"?1:0,W==="1"?1:0],base:this._doc,moved:!1}}else if(H){let T=this.roofFixed(this._doc.settings.roof.sections?.find(O=>O.id===H));T&&this._roofId===H&&(this._fixedHint=!0),this._roofId=H,this.drag=this.isAdmin&&!T?{kind:"roofmove",id:H,start:i,startScreen:n,base:this._doc,moved:!1}:{kind:"pan",last:n}}else if(this.isAdmin){this._roofId=null;let T=this.snap(i,void 0,t.altKey);this.drag={kind:"rect",start:T,end:T,roof:!0}}else this.drag={kind:"pan",last:n};return}let s=this._tool==="pool"&&!this._pipeMode;if(this._tool==="rect"||(this._tool==="outdoor"||s)&&!this._outdoorFree||this._tool==="hole"){let $=this.snap(i,void 0,t.altKey);this.drag={kind:"rect",start:$,end:$,outdoor:this._tool==="outdoor"||s,hole:this._tool==="hole"};return}if(this._tool==="polygon"||this._tool==="measure"||(this._tool==="outdoor"||s)&&this._outdoorFree){this.drag={kind:"tap",startScreen:n,last:n,panning:!1};return}if(this._tool==="opening"){this.placeOpening(this._openingPreset,n)||(this.drag={kind:"pan",last:n});return}if(this.isAdmin&&(this._tool==="select"||this._tool==="furniture")&&(t.shiftKey||this._multiMode)){let $=o.closest("[data-furniture]");$?(this.toggleMulti($.getAttribute("data-furniture")),this.drag=null):this.drag={kind:"marquee",start:i,end:i,add:!0};return}let a=this.labelGripAt(n)??null;if(a){if(this.doubleTap(t,`label:${a.id}`)){this.change((H,E)=>{let D=E.rooms.find(S=>S.id===a.id);D&&delete D.label_offset}),this.drag={kind:"pan",last:n};return}let[$,A]=fo(a);this.drag={kind:"roomlabel",roomId:a.id,grab:[i[0]-$,i[1]-A],base:this._doc,moved:!1};return}let l=o.closest("[data-device]");if(l&&this.isAdmin){this.drag={kind:"device",entityId:l.getAttribute("data-device"),start:i,startScreen:n,base:this._doc,moved:!1};return}let c=o.closest("[data-opening]");if(c){let $=c.getAttribute("data-opening");this.selectItem("opening",$),this.drag=this.isAdmin?{kind:"opening",id:$,startScreen:n,base:this._doc,moved:!1}:{kind:"pan",last:n};return}let d=o.closest("[data-resize]");if(d&&this.isAdmin){let[$,A,H]=d.getAttribute("data-resize").split(":"),E=[A==="1"?1:-1,H==="1"?1:-1],D=this.floor?.furniture.find(R=>R.id===$),S=D?[i[0]-oo(D,E)[0],i[1]-oo(D,E)[1]]:void 0;this.drag={kind:"resize",id:$,corner:E,base:this._doc,moved:!1,grab:S};return}let p=o.closest("[data-rotate]");if(p&&this.isAdmin){this.drag={kind:"rotate",id:p.getAttribute("data-rotate"),base:this._doc,moved:!1};return}let u=o.closest("[data-aim]");if(u&&this.isAdmin){this.drag={kind:"aim",entityId:u.getAttribute("data-aim"),base:this._doc,moved:!1};return}let h=o.closest("[data-furniture]");if(h&&!o.closest("[data-vertex], [data-mid], [data-out-vertex], [data-out-mid]")){let $=h.getAttribute("data-furniture"),A=Date.now(),H=this.lastFurnTap?.id===$&&A-this.lastFurnTap.t<400;this.lastFurnTap={id:$,t:A};let E=this.floor.furniture.find(S=>S.id===$);H&&E?.group?(this.selectItem("furniture",$),this._single=!0):(!this.selection().includes($)||this._single)&&this.selectItem("furniture",$);let D=this.selection();this.drag=this.isAdmin?D.length>1?{kind:"furnset",ids:D,start:i,startScreen:n,base:this._doc,moved:!1}:{kind:"furniture",id:$,start:i,startScreen:n,base:this._doc,moved:!1}:{kind:"pan",last:n};return}let f=o.closest("[data-vertex]"),_=o.closest("[data-mid]");if(f&&this.room&&this.isAdmin){this._vertex=Number(f.getAttribute("data-vertex")),this.drag={kind:"vertex",roomId:this.room.id,index:this._vertex,base:this._doc,moved:!1};return}if(_&&this.room&&this.isAdmin){let $=Number(_.getAttribute("data-mid")),A=this.room.points,H=A[$],E=A[($+1)%A.length],D=[k((H[0]+E[0])/2),k((H[1]+E[1])/2)],S=this._doc,R=this.room.id;this.change((C,T)=>{let O=T.rooms.find(L=>L.id===R);O.points.splice($+1,0,D),O.wall_heights&&O.wall_heights.splice($+1,0,O.wall_heights[$]??null),O.wall_thickness&&O.wall_thickness.splice($+1,0,O.wall_thickness[$]??null);let W=Math.hypot(D[0]-H[0],D[1]-H[1]);if(O.wall_slopes){let L=O.wall_slopes[$]??null,U=Math.hypot(E[0]-H[0],E[1]-H[1])||1,G=L?Math.round((L[0]+(L[1]-L[0])*W/U)*1e3)/1e3:0;L&&(O.wall_slopes[$]=[L[0],G]),O.wall_slopes.splice($+1,0,L?[G,L[1]]:null)}for(let L of T.openings)L.room_id!==R||L.wall||(L.edge>$?L.edge+=1:L.edge===$&&L.offset>W&&(L.edge=$+1,L.offset=k(L.offset-W)))},S,!1),this._vertex=$+1,this.drag={kind:"vertex",roomId:R,index:$+1,base:S,moved:!0};return}let v=o.closest("[data-wall-end]");if(v&&this.isAdmin){let[$,A]=v.getAttribute("data-wall-end").split(":");this.drag={kind:"wallmove",id:$,end:A,start:i,startScreen:n,base:this._doc,moved:!1};return}let g=o.closest("[data-free-wall]");if(g){let $=g.getAttribute("data-free-wall");this.selectItem("wall",$),this.drag=this.isAdmin?{kind:"wallmove",id:$,end:null,start:i,startScreen:n,base:this._doc,moved:!1}:{kind:"pan",last:n};return}let w=o.closest("[data-out-box]");if(w&&this.isAdmin){let[$,A]=w.getAttribute("data-out-box").split(":");this.drag={kind:"outbox",id:$,corner:Number(A),base:this._doc,moved:!1};return}let y=o.closest("[data-out-mid]");if(y&&this.isAdmin){let[$,A]=y.getAttribute("data-out-mid").split(":"),H=Number(A);this.change((E,D)=>{let S=D.outdoor.find(O=>O.id===$);if(!S||!S.points[H])return;let R=S.points[H],C=S.points[(H+1)%S.points.length],T=Math.hypot(C[0]-R[0],C[1]-R[1])/2;S.points.splice(H+1,0,[k((R[0]+C[0])/2),k((R[1]+C[1])/2)]);for(let O of S.gates??[])O.edge>H?O.edge+=1:O.edge===H&&O.at>T&&(O.edge=H+1,O.at=k(O.at-T))}),this.drag={kind:"outvertex",id:$,index:H+1,base:this._doc,moved:!1};return}let x=o.closest("[data-out-vertex]");if(x&&this.isAdmin){let[$,A]=x.getAttribute("data-out-vertex").split(":");this.drag={kind:"outvertex",id:$,index:Number(A),base:this._doc,moved:!1};return}let M=o.closest("[data-outdoor]");if(M&&!o.closest("[data-room]")&&!this.roomAt(i)){let $=this.outdoorAt(i)??M.getAttribute("data-outdoor");this.selectItem("outdoor",$),this.drag=this.isAdmin?{kind:"outdoor",id:$,start:i,startScreen:n,base:this._doc,moved:!1}:{kind:"pan",last:n};return}let I=o.closest("[data-room]")?.getAttribute("data-room")??this.roomAt(i);if(I){I!==this._roomId&&(this._vertex=null),this.selectItem("room",I),this.drag=this.isAdmin&&this._tool!=="furniture"?{kind:"room",roomId:I,start:i,startScreen:n,base:this._doc,moved:!1}:{kind:"pan",last:n};return}this.selectItem("room",null),this.drag={kind:"pan",last:n}}onPointerMove(t){if(this.rightPress&&!this.rightPress.moved){let o=this.localPoint(t);Math.hypot(o[0]-this.rightPress.at[0],o[1]-this.rightPress.at[1])>5&&(this.rightPress.moved=!0)}if(this.pressStart){let o=this.localPoint(t);Math.hypot(o[0]-this.pressStart[0],o[1]-this.pressStart[1])>8&&(clearTimeout(this.pressTimer),this.pressStart=null,this.fixedPan&&(this._fixedHint=!0))}else this.fixedPan&&!this._fixedHint&&this.drag?.kind==="pan"&&(this._fixedHint=!0);let e=this.localPoint(t);if(this.pointers.has(t.pointerId)&&this.pointers.set(t.pointerId,e),this.pinch){let o=this.pinchState();o&&(this.zoomAt(o.dist/Math.max(1,this.pinch.dist),...o.mid),this._view={...this._view,ox:this._view.ox+o.mid[0]-this.pinch.mid[0],oy:this._view.oy+o.mid[1]-this.pinch.mid[1]},this.pinch=o);return}let n=this.toWorld(...e),i=this.drag;if(!i){this._tool!=="select"&&this._tool!=="furniture"&&this.floor&&(this._cursor=this.snap(n,void 0,t.altKey));return}switch(i.kind){case"pan":this._view={...this._view,ox:this._view.ox+e[0]-i.last[0],oy:this._view.oy+e[1]-i.last[1]},i.last=e;break;case"tap":(i.panning||Math.hypot(e[0]-i.startScreen[0],e[1]-i.startScreen[1])>6)&&(i.panning=!0,this._view={...this._view,ox:this._view.ox+e[0]-i.last[0],oy:this._view.oy+e[1]-i.last[1]}),i.last=e;break;case"rect":i.end=this.snap(n,void 0,t.altKey),this.requestUpdate();break;case"freewall":{let o=this.snap(n,void 0,t.altKey);t.shiftKey&&(o=Math.abs(o[0]-i.start[0])>Math.abs(o[1]-i.start[1])?[o[0],i.start[1]]:[i.start[0],o[1]]),i.end=o,this.requestUpdate();break}case"wallmove":{if(!i.moved&&Math.hypot(e[0]-i.startScreen[0],e[1]-i.startScreen[1])<5)return;i.moved=!0;let o=(i.base.floors.find(a=>a.id===this._floorId)?.walls??[]).find(a=>a.id===i.id);if(!o)return;let s;if(i.end){let a=this.snap(n,void 0,t.altKey);s=i.end==="a"?{a,b:o.b}:{a:o.a,b:a}}else{let a=t.altKey?.01:this._doc.settings.grid,l=Math.round((n[0]-i.start[0])/a)*a,c=Math.round((n[1]-i.start[1])/a)*a;s={a:[k(o.a[0]+l),k(o.a[1]+c)],b:[k(o.b[0]+l),k(o.b[1]+c)]}}this.change((a,l)=>Object.assign((l.walls??[]).find(c=>c.id===i.id),s),i.base,!1);break}case"vertex":{let o=this.snap(n,{roomId:i.roomId,index:i.index},t.altKey);i.moved=!0,this.change((s,a)=>{a.rooms.find(l=>l.id===i.roomId).points[i.index]=o},i.base,!1);break}case"room":{if(!i.moved&&Math.hypot(e[0]-i.startScreen[0],e[1]-i.startScreen[1])<5)return;i.moved=!0;let o=i.base.floors.find(c=>c.id===this._floorId)?.rooms.find(c=>c.id===i.roomId);if(!o)return;let s=this.roomDelta(o,[n[0]-i.start[0],n[1]-i.start[1]],t.altKey),a=i.base.floors.find(c=>c.id===this._floorId),l=new Set(a.placements.filter(c=>B([c.x,c.z],o.points)).map(c=>c.entity_id));this.change((c,d)=>{let p=d.rooms.find(u=>u.id===i.roomId);p.points=o.points.map(([u,h])=>[k(u+s[0]),k(h+s[1])]),d.placements=a.placements.map(u=>l.has(u.entity_id)?{...u,x:k(u.x+s[0]),z:k(u.z+s[1])}:u)},i.base,!1);break}case"roofmove":{if(!i.moved&&Math.hypot(e[0]-i.startScreen[0],e[1]-i.startScreen[1])<5)return;i.moved=!0;let o=t.altKey?.01:this._doc.settings.grid,s=k(Math.round((n[0]-i.start[0])/o)*o),a=k(Math.round((n[1]-i.start[1])/o)*o),l=i.base.settings.roof.sections?.find(c=>c.id===i.id);if(!l)return;this.change(c=>{let d=c.settings.roof.sections?.find(p=>p.id===i.id);d&&(Object.assign(d,{x0:k(l.x0+s),x1:k(l.x1+s),z0:k(l.z0+a),z1:k(l.z1+a)}),l.pivot&&(d.pivot=[k(l.pivot[0]+s),k(l.pivot[1]+a)]),l.points&&(d.points=l.points.map(([p,u])=>[k(p+s),k(u+a)])))},i.base,!1);break}case"solarturn":{i.moved=!0;let o=i.base.settings.roof.solar?.find(u=>u.id===i.id),s=o?qt(i.base,o):null;if(!o||!s)return;let[a,l]=Oi(s,o),c=Math.atan2(n[0]-a,-(n[1]-l))*180/Math.PI,d=t.altKey?1:15;c=Math.round(c/d)*d;let p=zi(i.base,o,c);this.change(u=>{let h=u.settings.roof.solar?.find(f=>f.id===i.id);h&&Object.assign(h,p)},i.base,!1);break}case"solarmove":{if(!i.moved&&Math.hypot(e[0]-i.startScreen[0],e[1]-i.startScreen[1])<5)return;i.moved=!0;let o=i.win?i.base.settings.roof.windows?.find(v=>v.id===i.id):void 0,s=i.win?o?Xn(o):void 0:i.base.settings.roof.solar?.find(v=>v.id===i.id),a=i.win?xt(i.base):[...xt(i.base),...this._floorId?Ee(i.base,this._floorId):[]],l=s?qt(i.base,s,a):null;if(!s||!l)return;let c=t.altKey?.01:.05,d=v=>k(Math.round(v/c)*c),p=l.unbounded?null:qp(a,n),u=l,h,f;if(p&&i.grab)u=p.face,h=d(p.u-i.grab.du),f=Number.isNaN(p.s)?p.face.key===s.face?s.v:Math.max(0,p.face.ls-1.5):d(p.s-i.grab.ds);else{let v=n[0]-i.start[0],g=n[1]-i.start[1],w=[l.es[0],l.es[2]],y=w[0]*w[0]+w[1]*w[1]||1;h=d(s.u+v*l.eu[0]+g*l.eu[2]),f=d(s.v+(v*w[0]+g*w[1])/y)}let _=Jn(u,{...s,face:u.key,u:h,v:f,tilt:u.flat?s.tilt??15:s.tilt});this.change(v=>{if(i.win){let w=v.settings.roof.windows?.find(y=>y.id===i.id);w&&Object.assign(w,{face:u.key,..._});return}let g=v.settings.roof.solar?.find(w=>w.id===i.id);g&&Object.assign(g,{face:u.key,..._},u.flat&&g.tilt==null?{tilt:15}:{})},i.base,!1);break}case"outbox":{i.moved=!0;let o=this.snap(n,void 0,t.altKey),s=i.base.floors.find(g=>g.id===this._floorId)?.outdoor.find(g=>g.id===i.id);if(!s?.pool_shape)return;let a=zt(s.points),c=[[a.x0,a.z0],[a.x1,a.z0],[a.x1,a.z1],[a.x0,a.z1]][(i.corner+2)%4],d=o[0]-c[0],p=o[1]-c[1];if(s.pool_shape==="round"){let g=Math.max(Math.abs(d),Math.abs(p),.5);d=Math.sign(d||1)*g,p=Math.sign(p||1)*g}else d=Math.sign(d||1)*Math.max(Math.abs(d),.5),p=Math.sign(p||1)*Math.max(Math.abs(p),.5);let u=Math.min(c[0],c[0]+d),h=Math.max(c[0],c[0]+d),f=Math.min(c[1],c[1]+p),_=Math.max(c[1],c[1]+p),v=s.pool_shape;this.change((g,w)=>{let y=w.outdoor.find(x=>x.id===i.id);y&&(y.points=io(v,k(u),k(f),k(h),k(_)))},i.base,!1);break}case"pipept":{i.moved=!0;let o=this.snap(n,void 0,t.altKey);this.change((s,a)=>{let l=a.outdoor.find(c=>c.id===i.pool)?.pool?.pipes?.find(c=>c.id===i.pipe);l&&(l.points[i.index]=[k(o[0]),k(o[1])])},i.base,!1);break}case"poolport":{i.moved=!0;let o=this.snap(n,void 0,t.altKey);this.change((s,a)=>{let l=a.outdoor.find(u=>u.id===i.pool),c=l?.pool?.ports?.find(u=>u.id===i.id);if(!l||!c)return;let[d,p]=c.kind==="skimmer"||c.kind==="inlet"?No(l.points,o):o;c.x=k(d),c.z=k(p)},i.base,!1);break}case"pooljoint":{if(!i.moved&&Math.hypot(n[0]-i.start[0],n[1]-i.start[1])<.05)break;i.moved=!0;let o=i.base.floors.flatMap(a=>a.outdoor).find(a=>a.id===i.pool)?.pool?.joints?.find(a=>a.id===i.id);if(!o)break;let s=this.snap([o.x+n[0]-i.start[0],o.z+n[1]-i.start[1]],void 0,t.altKey);if(o.kind==="wall"){let a=[-(o.nz??0),o.nx??0],l=(s[0]-o.x)*a[0]+(s[1]-o.z)*a[1];s=[o.x+a[0]*l,o.z+a[1]*l]}this.change(a=>{let l=a.floors.flatMap(c=>c.outdoor).find(c=>c.id===i.pool)?.pool?.joints?.find(c=>c.id===i.id);l&&([l.x,l.z]=[k(s[0]),k(s[1])])},i.base,!1);break}case"pooldev":{if(!i.moved&&Math.hypot(n[0]-i.start[0],n[1]-i.start[1])<.05)break;i.moved=!0;let o=i.base.floors.flatMap(a=>a.furniture).find(a=>a.id===i.id);if(!o)break;let s=this.snap([o.x+n[0]-i.start[0],o.z+n[1]-i.start[1]],void 0,t.altKey);this.change(a=>{let l=a.floors.flatMap(c=>c.furniture).find(c=>c.id===i.id);l&&([l.x,l.z]=[k(s[0]),k(s[1])])},i.base,!1);break}case"outvertex":{i.moved=!0;let o=this.snap(n,void 0,t.altKey),s=i.base.floors.find(l=>l.id===this._floorId)?.outdoor.find(l=>l.id===i.id);if(!s)return;let a=mo(s.points);this.change((l,c)=>{let d=c.outdoor.find(f=>f.id===i.id);if(!d)return;let p=s.points.map(f=>[...f]),u=i.index,h=s.points[u];p[u]=[k(o[0]),k(o[1])],a&&s.points.forEach((f,_)=>{_!==u&&(Math.abs(f[0]-h[0])<1e-6&&(p[_][0]=k(o[0])),Math.abs(f[1]-h[1])<1e-6&&(p[_][1]=k(o[1])))}),d.points=p},i.base,!1);break}case"cablept":{i.moved=!0;let o=this.snap(n,void 0,t.altKey);this.change(s=>{let a=s.settings.roof.cables?.find(l=>l.id===i.id);a&&a.points[i.index]&&(a.points[i.index]=[k(o[0]),k(o[1])])},i.base,!1);break}case"roomlabel":{i.moved=!0,this.change((o,s)=>{let a=s.rooms.find(d=>d.id===i.roomId);if(!a)return;let[l,c]=Tt(a.points);a.label_offset=[k(n[0]-i.grab[0]-l),k(n[1]-i.grab[1]-c)]},i.base,!1);break}case"holopt":{i.moved=!0;let o=this.snap(n,void 0,t.altKey);this.change(s=>s.settings.roof.hologram={...s.settings.roof.hologram??eo,place:"free",x:k(o[0]),z:k(o[1])},i.base,!1);break}case"bgmove":{i.moved=!0;let o=n[0]-i.start[0],s=n[1]-i.start[1];this.change((a,l)=>{l.background&&(l.background.x=k(i.bx+o),l.background.z=k(i.bz+s))},i.base,!1);break}case"bgrotate":{i.moved=!0;let o=this.floor?.background,s=o?this._images[o.image_id]:void 0;if(!o||!s)break;let a=o.width*s.aspect,l=[o.x+o.width/2,o.z+a/2],c=Math.atan2(n[1]-l[1],n[0]-l[0]),d=i.rot+(c-i.start)*180/Math.PI;d=t.shiftKey?Math.round(d/15)*15:Math.round(d*10)/10,d=((d+180)%360+360)%360-180,this.change((p,u)=>{u.background&&(u.background.rotation=d)},i.base,!1);break}case"bgscale":{i.moved=!0;let o=this.floor?.background,s=o?this._images[o.image_id]:void 0;if(!o||!s)break;let[a]=this.bgLocal(o,n,s.aspect),l=Math.max(.5,k(a));this.change((c,d)=>{d.background&&(d.background.width=l)},i.base,!1);break}case"roofvertex":{i.moved=!0;let o=this.snap(n,void 0,t.altKey);this.change(s=>{let a=s.settings.roof.sections?.find(l=>l.id===i.id);!a?.points||i.index>=a.points.length||(a.points[i.index]=[k(o[0]),k(o[1])],Object.assign(a,Ko(a.points)))},i.base,!1);break}case"roofcorner":{i.moved=!0;let o=this.snap(n,void 0,t.altKey);this.change(s=>{let a=s.settings.roof.sections?.find(p=>p.id===i.id);if(!a)return;let l=ae(a);l&&!a.pivot&&(a.pivot=[k(l.p[0]),k(l.p[1])]);let[c,d]=Ut(ae(a),o,!0);i.corner[0]===(a.x1>=a.x0?1:0)?a.x1=k(c):a.x0=k(c),i.corner[1]===(a.z1>=a.z0?1:0)?a.z1=k(d):a.z0=k(d)},i.base,!1);break}case"opening":{if(!i.moved&&Math.hypot(e[0]-i.startScreen[0],e[1]-i.startScreen[1])<5)return;i.moved=!0;let o=i.base.floors.find(c=>c.id===this._floorId),s=o?.openings.find(c=>c.id===i.id),a=s&&o?Ge(s,o.rooms,o.walls??[]):null;if(!s||!a)return;let l=this.offsetOnEdge(a.room,a.edge,n,s.width,t.altKey);this.change((c,d)=>ve(d.openings.find(p=>p.id===i.id),{offset:l}),i.base,!1);break}case"furniture":{if(!i.moved&&Math.hypot(e[0]-i.startScreen[0],e[1]-i.startScreen[1])<5)return;i.moved=!0;let o=i.base.floors.find(p=>p.id===this._floorId)?.furniture.find(p=>p.id===i.id);if(!o)return;let s=t.altKey?.01:this._doc.settings.grid,a=k(Math.round((o.x+n[0]-i.start[0])/s)*s),l=k(Math.round((o.z+n[1]-i.start[1])/s)*s),c=o.rotation,d=t.altKey?null:this.snapToWall({...o,x:a,z:l});d&&({x:a,z:l,rotation:c}=d),this.change((p,u)=>ve(u.furniture.find(h=>h.id===i.id),{x:a,z:l,rotation:c}),i.base,!1);break}case"furnset":{if(!i.moved&&Math.hypot(e[0]-i.startScreen[0],e[1]-i.startScreen[1])<5)return;i.moved=!0;let o=t.altKey?.01:this._doc.settings.grid,s=k(Math.round((n[0]-i.start[0])/o)*o),a=k(Math.round((n[1]-i.start[1])/o)*o),l=new Set(i.ids);this.change((c,d)=>{for(let p of d.furniture)l.has(p.id)&&Object.assign(p,{x:k(p.x+s),z:k(p.z+a)})},i.base,!1);break}case"marquee":i.end=n,this.requestUpdate();break;case"outdoor":{if(!i.moved&&Math.hypot(e[0]-i.startScreen[0],e[1]-i.startScreen[1])<5)return;i.moved=!0;let o=i.base.floors.find(c=>c.id===this._floorId)?.outdoor.find(c=>c.id===i.id);if(!o)return;let s=t.altKey?.01:this._doc.settings.grid,a=Math.round((n[0]-i.start[0])/s)*s,l=Math.round((n[1]-i.start[1])/s)*s;this.change((c,d)=>{let p=d.outdoor.find(u=>u.id===i.id);p.points=o.points.map(([u,h])=>[k(u+a),k(h+l)]),p.pool?.ports&&o.pool?.ports&&(p.pool.ports=o.pool.ports.map(u=>({...u,x:k(u.x+a),z:k(u.z+l)})))},i.base,!1);break}case"resize":{i.moved=!0;let o=i.base.floors.find(l=>l.id===this._floorId)?.furniture.find(l=>l.id===i.id);if(!o)return;let s=i.grab?[n[0]-i.grab[0],n[1]-i.grab[1]]:n,a=jl(o,i.corner,s,t.altKey?.01:this._doc.settings.grid);this.change((l,c)=>ve(c.furniture.find(d=>d.id===i.id),a),i.base,!1);break}case"rotate":{i.moved=!0;let o=i.base.floors.find(l=>l.id===this._floorId)?.furniture.find(l=>l.id===i.id);if(!o)return;let s=Math.atan2(-(n[0]-o.x),n[1]-o.z)*180/Math.PI,a=t.altKey?1:15;s=(Math.round(s/a)*a%360+360)%360,this.change((l,c)=>ve(c.furniture.find(d=>d.id===i.id),{rotation:s}),i.base,!1);break}case"aim":{i.moved=!0;let o=i.base.floors.find(c=>c.id===this._floorId)?.placements.find(c=>c.entity_id===i.entityId);if(!o)return;let s=Math.atan2(-(n[0]-o.x),n[1]-o.z)*180/Math.PI,a=t.altKey?1:5;s=(Math.round(s/a)*a%360+360)%360;let l=Math.min(50,Math.max(.5,Math.round(Math.hypot(n[0]-o.x,n[1]-o.z)*10)/10));this.change((c,d)=>ve(d.placements.find(p=>p.entity_id===i.entityId),{rotation:s,reach:l}),i.base,!1);break}case"device":{if(!i.moved&&Math.hypot(e[0]-i.startScreen[0],e[1]-i.startScreen[1])<5)return;i.moved=!0;let o=i.base.floors.find(c=>c.id===this._floorId)?.placements.find(c=>c.entity_id===i.entityId);if(!o)return;let s=t.altKey?.01:this._doc.settings.grid,a=k(Math.round((o.x+n[0]-i.start[0])/s)*s),l=k(Math.round((o.z+n[1]-i.start[1])/s)*s);this.change((c,d)=>ve(d.placements.find(p=>p.entity_id===i.entityId),{x:a,z:l}),i.base,!1);break}}}onPointerUp(t){let e=this.rightPress;if(this.rightPress=null,e&&t.button===2&&(this.rightUp=performance.now(),!e.moved&&t.type!=="pointercancel"&&(this._tool==="select"||this._tool==="furniture")&&this.openContext(e.target,e.at)),clearTimeout(this.pressTimer),this.pressStart=null,this.fixedPan=!1,this.pointers.delete(t.pointerId),this.pinch){this.pointers.size<2&&(this.pinch=null);return}let n=this.drag;if(this.drag=null,!n||t.type==="pointercancel"){n&&Fu.has(n.kind)&&"moved"in n&&n.moved&&"base"in n&&this.restoreLive(n.base);return}let i=this.localPoint(t);switch(n.kind){case"freewall":{Math.hypot(n.end[0]-n.start[0],n.end[1]-n.start[1])>=.2&&this.addFreeWall(n.start,n.end),this._guides={};break}case"wallmove":n.moved&&this.pushHistory(n.base),this._guides={};break;case"rect":{let[o,s]=n.start,[a,l]=n.end;if(Math.abs(a-o)>=.2&&Math.abs(l-s)>=.2){let c=[Math.min(o,a),Math.min(s,l)],d=[Math.max(o,a),Math.max(s,l)],p=[c,[d[0],c[1]],d,[c[0],d[1]]];n.outdoor?this.addOutdoor(p):n.hole?this.addHole(c,d):n.roof?this.addRoofSection(c,d):this.addRoom(p)}this._guides={};break}case"tap":if(n.panning)break;this._tool==="measure"?this._draft=[this.snap(this.toWorld(...i),void 0,t.altKey)]:this.addDraftPoint(this.snap(this.toWorld(...i),void 0,t.altKey),i);break;case"marquee":{let[o,s]=[Math.min(n.start[0],n.end[0]),Math.max(n.start[0],n.end[0])],[a,l]=[Math.min(n.start[1],n.end[1]),Math.max(n.start[1],n.end[1])],c=(this.floor?.furniture??[]).filter(d=>d.x>=o&&d.x<=s&&d.z>=a&&d.z<=l).map(d=>d.id);c.length&&this.setMulti([...new Set([...this.selection(),...this.withGroups(c)])]);break}case"opening":case"furniture":case"furnset":case"rotate":case"aim":case"resize":case"outdoor":case"solarmove":case"solarturn":case"roofmove":case"roofcorner":case"roofvertex":case"cablept":case"outvertex":case"outbox":case"pipept":case"poolport":case"pooljoint":n.moved?this.pushHistory(n.base):(n.kind==="poolport"||n.kind==="pooljoint")&&this.openCard(n.pool,`${n.kind==="poolport"?"port":"joint"}:${n.id}`);break;case"holopt":case"roomlabel":case"bgmove":case"bgscale":case"bgrotate":n.moved&&this.pushHistory(n.base);break;case"pooldev":{n.moved?this.pushHistory(n.base):this._doc.floors.flatMap(o=>o.furniture).find(o=>o.id===n.id)?.type==="pool_valve"?this.togglePoolValve(n.id):this.poolArea&&this.openCard(this.poolArea.id,`dev:${n.id}`);break}case"device":n.moved?this.pushHistory(n.base):this.selectItem("device",n.entityId);break;case"vertex":case"room":n.moved&&this.pushHistory(n.base),this._guides={};break;default:break}}onWheel(t){t.preventDefault();let[e,n]=this.localPoint(t);this.zoomAt(Math.exp(-t.deltaY*(t.deltaMode===1?.05:.0015)),e,n)}pinchState(){let t=[...this.pointers.values()];if(t.length<2)return null;let[e,n]=t;return{dist:Math.hypot(e[0]-n[0],e[1]-n[1]),mid:[(e[0]+n[0])/2,(e[1]+n[1])/2]}}pushHistory(t){this.past.push(JSON.stringify(t)),this.past.length>zu&&this.past.shift(),this.future=[],this._canUndo=!0,this._canRedo=!1}restoreLive(t){this._doc=t,this.dispatchEvent(new CustomEvent("building-changed",{detail:{building:t},bubbles:!0,composed:!0}))}roomDelta(t,e,n){if(n)return e;let i=this._doc.settings.grid,o=[Math.round(e[0]/i)*i,Math.round(e[1]/i)*i],a=qi/this._view.scale;this._guides={};for(let l of this.floor?.rooms??[])if(l.id!==t.id)for(let c of l.points)for(let d of t.points){let p=Math.hypot(d[0]+e[0]-c[0],d[1]+e[1]-c[1]);p<a&&(a=p,o=[c[0]-d[0],c[1]-d[1]],this._guides={point:c})}return o}roomAt(t){return(this.floor?.rooms??[]).filter(i=>B(t,i.points)).sort((i,o)=>Pt(i.points)-Pt(o.points))[0]?.id??null}outdoorAt(t){return(this.floor?.outdoor??[]).filter(i=>i.points.length>=3&&B(t,i.points)).sort((i,o)=>Pt(i.points)-Pt(o.points))[0]?.id??null}get drawingPoints(){return this._tool==="polygon"||(this._tool==="outdoor"||this._tool==="pool"&&!this._pipeMode)&&this._outdoorFree}addDraftPoint(t,e){let n=this._draft;if(n.length>=3){let[o,s]=this.toScreen(n[0]);if(Math.hypot(o-e[0],s-e[1])<14){this.closeDraft();return}}let i=n[n.length-1];i&&Math.hypot(i[0]-t[0],i[1]-t[1])<1e-6||(this._draft=[...n,t])}closeDraft(){this._draft.length>=3&&Math.abs(Pt(this._draft))>.05&&(this._tool==="outdoor"||this._tool==="pool"?this.addOutdoor(this._draft):this.addRoom(this._draft)),this._draft=[],this._cursor=null,this._guides={}}measureStep(t){let e=this._draft[this._draft.length-1];if(!e||!(this._measureLen>0))return;let n=Ln(e,this._measureLen,t),i=this._draft[0];if(this._draft.length>=3&&Math.hypot(n[0]-i[0],n[1]-i[1])<.01){this.closeDraft();return}this._draft=[...this._draft,n]}rectBySize(){let t=this._draft[0]??[0,0],[e,n]=this._rectSize;e>.1&&n>.1&&(this.addRoom([t,Ln(t,e,"right"),Ln(Ln(t,e,"right"),n,"down"),Ln(t,n,"down")]),this._draft=[])}renderMeasureForm(){let t=this._draft,e=t[0],n=t[t.length-1],i=e&&n&&t.length>1?Math.hypot(n[0]-e[0],n[1]-e[1]):0,o=[["up","\u2191"],["left","\u2190"],["right","\u2192"],["down","\u2193"]],s=a=>Jt(this.hass,a,2);return m`<section>
      <h3>${this.t("measure")}</h3>
      ${e?m`<p class="fp3d-sub">${this.t("measure_from",{x:this.m(e[0]),z:this.m(e[1])})}</p>
            <div class="fp3d-form">
              <label class="fp3d-field fp3d-wide"
                >${Mi(this.t("measure_length"),this.unit)}
                <input
                  class="fp3d-measure-input"
                  type=${this.unit==="imperial"?"text":"number"}
                  inputmode="decimal"
                  step="0.01"
                  min="0.05"
                  .value=${this.lenValue(this._measureLen)}
                  @change=${a=>this._measureLen=this.readLen(a.target.value)??0}
                  @keydown=${a=>{let l={ArrowRight:"right",ArrowLeft:"left",ArrowUp:"up",ArrowDown:"down"}[a.key];l?(a.preventDefault(),this.measureStep(l)):a.key==="Enter"&&this.closeDraft()}}
              /></label>
              <div class="fp3d-arrows fp3d-wide">
                ${o.map(([a,l])=>m`<button class="fp3d-btn fp3d-arrow-${a}" title=${this.t(`dir_${a}`)} @click=${()=>this.measureStep(a)}>${l}</button>`)}
              </div>
            </div>
            ${t.length>1?m`<ol class="fp3d-measure-list">
                  ${t.slice(1).map((a,l)=>m`<li>${this.m(Math.hypot(a[0]-t[l][0],a[1]-t[l][1]))}</li>`)}
                </ol>`:b}
            <div class="fp3d-actions">
              <button class="fp3d-btn fp3d-primary" ?disabled=${t.length<3} @click=${()=>this.closeDraft()}>${this.t("measure_close")}</button>
              <button class="fp3d-btn" ?disabled=${t.length<2} @click=${()=>this._draft=t.slice(0,-1)}>${this.t("measure_undo")}</button>
            </div>
            ${t.length>=3?m`<p class="fp3d-sub">${this.t("measure_gap",{gap:s(i)})}</p>`:b}`:m`<p class="fp3d-sub">${this.t("measure_start")}</p>`}
      <h4 class="fp3d-lib-head">${this.t("rect_by_size")}</h4>
      <div class="fp3d-form">
        ${this.len(this.t("width"),this._rectSize[0],a=>this._rectSize=[Math.max(.1,a),this._rectSize[1]],.01,.1)}
        ${this.len(this.t("depth"),this._rectSize[1],a=>this._rectSize=[this._rectSize[0],Math.max(.1,a)],.01,.1)}
        <button class="fp3d-btn fp3d-wide" @click=${()=>this.rectBySize()}>${this.t("rect_add")}</button>
      </div>
      <p class="fp3d-sub">${this.t("measure_hint")}</p>
    </section>`}addFreeWall(t,e){if(!this.floor)return;let n={id:q("wall"),a:[k(t[0]),k(t[1])],b:[k(e[0]),k(e[1])],thickness:null};this.change((i,o)=>o.walls=[...o.walls??[],n]),this.selectItem("wall",n.id)}get freeWall(){return this._wallId?(this.floor?.walls??[]).find(t=>t.id===this._wallId):void 0}updateFreeWall(t){let e=this._wallId;e&&this.change((n,i)=>Object.assign((i.walls??[]).find(o=>o.id===e),t))}deleteFreeWall(){let t=this._wallId;!t||!this.isAdmin||!this.confirmFixedDelete("wall",t)||(this.change((e,n)=>{n.walls=(n.walls??[]).filter(i=>i.id!==t),n.openings=n.openings.filter(i=>i.wall!==t)}),this._wallId=null)}renderFreeWalls(t){return z`<g>${(t.walls??[]).map(e=>{let[n,i]=this.toScreen(e.a),[o,s]=this.toScreen(e.b),a=e.id===this._wallId;return z`<g data-free-wall=${e.id} class=${`fp3d-free-wall${a?" fp3d-free-wall-sel":""}`}>
        <line class="fp3d-hit" x1=${n} y1=${i} x2=${o} y2=${s} />
        <line class="fp3d-free-wall-line" x1=${n} y1=${i} x2=${o} y2=${s} />
      </g>
      ${a&&this.isAdmin&&!Ss(e,!0,this._doc.settings)?z`<g class="fp3d-vertex" data-wall-end=${`${e.id}:a`}><circle cx=${n} cy=${i} r="16" class="fp3d-hit" /><circle cx=${n} cy=${i} r="6" /></g>
            <g class="fp3d-vertex" data-wall-end=${`${e.id}:b`}><circle cx=${o} cy=${s} r="16" class="fp3d-hit" /><circle cx=${o} cy=${s} r="6" /></g>`:b}
      ${a&&e.slope?z`<text class="fp3d-vertex-no" x=${n+9} y=${i-9}>1</text><text class="fp3d-vertex-no" x=${o+9} y=${s-9}>2</text>`:b}`})}</g>`}renderFreeWallForm(t){let e=this.isAdmin,n=Math.hypot(t.b[0]-t.a[0],t.b[1]-t.a[1]),i=p=>{let h=Math.max(.1,p)/(n||1);this.updateFreeWall({b:[k(t.a[0]+(t.b[0]-t.a[0])*h),k(t.a[1]+(t.b[1]-t.a[1])*h)]})},o=[(t.a[0]+t.b[0])/2,(t.a[1]+t.b[1])/2],s=(p,u)=>{let h=u-o[p],f=_=>p===0?[k(_[0]+h),_[1]]:[_[0],k(_[1]+h)];this.updateFreeWall({a:f(t.a),b:f(t.b)})},a=this.floor?.height??2.5,l=t.slope??null,c=p=>this.updateFreeWall({slope:p?[Math.round(Math.max(.05,p[0])*1e3)/1e3,Math.round(Math.max(.05,p[1])*1e3)/1e3]:null}),d=p=>{this.updateFreeWall({color:p}),p&&this.showWallColours()};return m`<section>
      <div class="fp3d-h3row"><h3>${this.t("free_wall")}</h3>${this.fixButton("wall",t.id)}</div>
      <div class="fp3d-form">
        ${this.len(this.t("x"),o[0],p=>s(0,p))} ${this.len(this.t("z"),o[1],p=>s(1,p))}
        <p class="fp3d-sub fp3d-wide">${this.t("wall_pos_hint")}</p>
        ${this.len(this.t("wall_length"),n,i,.01,.1)}
        ${this.len(this.t("wall_thickness"),t.thickness??this._doc.settings.wall_interior,p=>this.updateFreeWall({thickness:Math.min(1,Math.max(.02,p))}),.01,.02)}
        ${l?m`${this.len(this.t("wall_slope_start",{n:1}),l[0],p=>c([p,l[1]]),.05,.05)}
            ${this.len(this.t("wall_slope_end",{n:2}),l[1],p=>c([l[0],p]),.05,.05)}`:this.len(this.t("wall_height"),t.height??a,p=>this.updateFreeWall({height:p>=a-.005?null:Math.max(.05,p)}),.05,.05)}
        ${e?m`<button class="fp3d-btn" aria-pressed=${!!l} title=${this.t("wall_slope_hint")} @click=${()=>c(l?null:[t.height??a,t.height??a])}>◢ ${this.t("wall_slope")}</button>`:b}
      </div>
      <div class="fp3d-wall-all">
        <span>🎨 ${this.t("color")}</span>
        <input type="color" title=${this.t("color")} ?disabled=${!e} .value=${t.color??"#f0ede8"} @change=${p=>d(p.target.value)} />
        ${e&&t.color?m`<button class="fp3d-btn" title=${this.t("color_reset")} @click=${()=>d(null)}>↺</button>`:b}
      </div>
      ${e?m`<div class="fp3d-actions">
            <button class="fp3d-btn fp3d-danger" @click=${()=>this.deleteFreeWall()}>${this.t("delete")}</button>
          </div>`:b}
      <p class="fp3d-sub">${this.t("free_wall_hint")}</p>
    </section>`}addHole(t,e){if(!this.floor)return;let n={id:q("hole"),type:"stairwell",x:k((t[0]+e[0])/2),z:k((t[1]+e[1])/2),w:k(e[0]-t[0]),d:k(e[1]-t[1]),h:.02,rotation:0,variant:null};this.change((i,o)=>o.furniture.push(n)),this.selectItem("furniture",n.id)}addOutdoor(t){if(!this.floor)return;let e=this._tool==="pool"?"pool":this._outdoorType??"lawn",n={id:q("outdoor"),type:e,points:t.map(([o,s])=>[k(o),k(s)])},i=e==="pool"&&!this._outdoorFree?this._poolShape:"rect";if(i==="round"||i==="oval"){let o=zt(n.points);n.points=io(i,o.x0,o.z0,o.x1,o.z1),n.pool_shape=i}e==="pool"&&this.pipeRules&&(n.pool={}),this.change((o,s)=>s.outdoor.push(n)),this.selectItem("outdoor",n.id)}get outdoorArea(){return this._outdoorId?this.floor?.outdoor.find(t=>t.id===this._outdoorId):void 0}updateOutdoor(t){let e=this._outdoorId;this.change((n,i)=>ve(i.outdoor.find(o=>o.id===e),t))}renderOutdoorPoints(t,e){let n=this.isAdmin,i=t.open?2:3,o=(a,l,c)=>{if(!Number.isFinite(c))return;let d=t.points.map(p=>[...p]);d[a][l]=k(c),this.updateOutdoor({points:d})},s=a=>{if(t.points.length<=i)return;let l=t.points.length,c=(a-1+l)%l,d=t.gates?.filter(p=>p.edge!==a&&p.edge!==c).map(p=>({...p,edge:p.edge>a?p.edge-1:p.edge}));this.updateOutdoor({points:t.points.filter((p,u)=>u!==a).map(p=>[...p]),...t.gates?{gates:d?.length?d:void 0}:{}})};return t.pool_shape?b:m`<details class="fp3d-points" ?open=${!e}>
      <summary>${this.t("points")} (${t.points.length})</summary>
      ${t.points.map((a,l)=>m`<div class="fp3d-point">
          <span class="fp3d-muted">${l+1}</span>
          ${this.len(this.t("x"),a[0],c=>o(l,0,c))} ${this.len(this.t("z"),a[1],c=>o(l,1,c))}
          ${n?m`<button class="fp3d-btn" title=${this.t("delete_point")} ?disabled=${t.points.length<=i} @click=${()=>s(l)}>×</button>`:b}
        </div>`)}
    </details>`}deleteOutdoor(){let t=this._outdoorId;if(!t||!this.isAdmin||!this.confirmFixedDelete("outdoor",t))return;let e=this.floor?.outdoor.find(i=>i.id===t),n=e?.pool?.pipes?.length??0;e?.type==="pool"&&n&&!confirm(this.t("pool_delete_confirm",{n}))||(this.change((i,o)=>o.outdoor=o.outdoor.filter(s=>s.id!==t)),this._outdoorId=null)}duplicateOutdoor(){let t=this.outdoorArea;if(!t||!this.isAdmin)return;let e={...t,id:q("outdoor"),points:t.points.map(([n,i])=>[k(n+.5),k(i+.5)])};this.change((n,i)=>i.outdoor.push(e)),this.selectItem("outdoor",e.id)}addRoom(t){if(!this.floor)return;let e=q("room"),n=this.floor.rooms.length+1;this.change((i,o)=>o.rooms.push({id:e,name:this.t("new_room",{n}),area_id:null,points:t.map(([s,a])=>[k(s),k(a)]),floor_material:"wood"})),this._roomId=e,this._vertex=null}onKey=t=>{this.shiftHeld=t.shiftKey;let e=t.composedPath();if(e.some(i=>i instanceof HTMLInputElement||i instanceof HTMLSelectElement||i instanceof HTMLTextAreaElement)||!this.isConnected||!this.offsetParent)return;if(t.key===" "&&!(t.target instanceof HTMLButtonElement)&&!e.some(i=>i instanceof HTMLButtonElement)){this.spaceHeld=!0,t.preventDefault();return}let n=t.ctrlKey||t.metaKey;if(!(this._wallView&&!(n&&["z","y"].includes(t.key.toLowerCase())))){if(n&&t.key.toLowerCase()==="z")t.preventDefault(),t.shiftKey?this.redo():this.undo();else if(n&&t.key.toLowerCase()==="y")t.preventDefault(),this.redo();else if(n&&t.key.toLowerCase()==="d")t.preventDefault(),this._furnitureId?this.duplicateFurniture():this.duplicateRoom();else if(t.key==="Delete"||t.key==="Backspace"&&(this._tool==="select"||this._tool==="furniture"))this._deviceId?this.deleteItem("device",this._deviceId):this._outdoorId?this.deleteOutdoor():this._wallId?this.deleteFreeWall():this._openingId?this.deleteOpening():this._furnitureId?this.deleteFurniture():this._vertex!==null?this.deleteVertex(this._vertex):this.deleteRoom();else if(t.key.toLowerCase()==="l"&&!n&&this._tool==="roof"&&this.roofSection&&!this._doc.settings.lock_plan)this.updateRoofSection({locked:!this.roofSection.locked});else if(t.key.toLowerCase()==="l"&&!n&&this._furnitureId&&this.selection().length>1)this.lockSelection(!this.selection().every(i=>this.isFixedItem("furniture",i)));else if(t.key.toLowerCase()==="l"&&!n&&(this._furnitureId||this._deviceId)){let i=this.selectedFix;this.toggleFixed(i.kind,i.id)}else if(Object.prototype.hasOwnProperty.call(Hu,t.key)&&!n&&(this._tool==="select"||this._tool==="furniture")){let i=t.altKey?.01:t.shiftKey?.1:this._doc.settings.grid,[o,s]=Hu[t.key];this.nudge(o*i,s*i)&&t.preventDefault()}else if(t.key.toLowerCase()==="r"&&!n&&this._furnitureId)this.rotateFurniture(t.shiftKey?-90:90);else if(t.key==="Backspace"&&this.drawingPoints)this._draft=this._draft.slice(0,-1);else if(t.key==="Enter"&&this.drawingPoints)this.closeDraft();else if(t.key==="Escape"){if(this._ctx){this._ctx=null;return}if(this._pipeDraft){this._pipeDraft=null;return}if(this._pipeMode){this._pipeMode=!1;return}this._draft.length?this._draft=[]:this._tool!=="select"?this._tool="select":this.selectItem("room",null),this._cursor=null}}};nudge(t,e){let n=this.floor;if(!n||!this.isAdmin)return!1;let i=this.selectedFix,o=this._furnitureId?this.selection():[];if(i&&this.isFixedItem(i.kind,i.id)||o.some(a=>this.isFixedItem("furniture",a)))return this._fixedHint=!0,!0;let s=a=>[k(a[0]+t),k(a[1]+e)];if(o.length>1){let a=new Set(o);return this.change((l,c)=>{for(let d of c.furniture)a.has(d.id)&&([d.x,d.z]=s([d.x,d.z]))}),!0}if(this._deviceId){let a=this._deviceId;if(!n.placements.some(l=>l.entity_id===a))return!1;this.change((l,c)=>{let d=c.placements.find(p=>p.entity_id===a);[d.x,d.z]=s([d.x,d.z])})}else if(this._furnitureId){let a=this._furnitureId;this.change((l,c)=>{let d=c.furniture.find(p=>p.id===a);d&&([d.x,d.z]=s([d.x,d.z]))})}else if(this._openingId){let a=this.opening,l=a?Ge(a,n.rooms,n.walls??[]):null;if(!a||!l)return!1;let c=l.room.points[l.edge],d=l.room.points[(l.edge+1)%l.room.points.length],p=Math.hypot(d[0]-c[0],d[1]-c[1])||1,u=(t*(d[0]-c[0])+e*(d[1]-c[1]))/p;if(Math.abs(u)<1e-9)return!0;this.updateOpening({offset:this.clampOffset(l.room,l.edge,a.width,a.offset+u)})}else if(this._wallId){let a=this._wallId;this.change((l,c)=>{let d=(c.walls??[]).find(p=>p.id===a);d&&([d.a,d.b]=[s(d.a),s(d.b)])})}else if(this._outdoorId){let a=this._outdoorId;this.change((l,c)=>{let d=c.outdoor.find(p=>p.id===a);d&&(d.points=d.points.map(s))})}else if(this._roomId){let a=this._roomId,l=this._vertex,c=n.rooms.find(p=>p.id===a);if(!c)return!1;let d=new Set(n.placements.filter(p=>B([p.x,p.z],c.points)).map(p=>p.entity_id));this.change((p,u)=>{let h=u.rooms.find(f=>f.id===a);if(l!==null&&l<h.points.length){h.points[l]=s(h.points[l]);return}h.points=h.points.map(s);for(let f of u.placements)d.has(f.entity_id)&&([f.x,f.z]=s([f.x,f.z]))})}else return!1;return!0}get freeHaFloors(){let t=new Set(this._doc.floors.map(e=>e.ha_floor));return Object.values(this.hass?.floors??{}).filter(e=>!t.has(e.floor_id)).sort((e,n)=>(e.level??99)-(n.level??99)||e.name.localeCompare(n.name))}unplacedAreas(t){if(!t.ha_floor)return[];let e=new Set(this._doc.floors.flatMap(n=>[...n.rooms.map(i=>i.area_id),...(n.outdoor??[]).map(i=>i.area_id??null)]));return Object.values(this.hass?.areas??{}).filter(n=>n.floor_id===t.ha_floor&&!e.has(n.area_id)).sort((n,i)=>n.name.localeCompare(i.name))}addFloor(t=null){let e=this._doc.floors,n=q("floor"),i=t?.name??(e.length===0?this.t("default_floor"):this.t("new_floor",{n:e.length})),o=c=>c.ha_floor?this.hass?.floors?.[c.ha_floor]?.level:null,s={...Ls(n,i,Nl(e,t?.level,o)),ha_floor:t?.floor_id??null},a=structuredClone(this._doc),l=a.floors.findIndex(c=>c.elevation>s.elevation);a.floors.splice(l<0?a.floors.length:l,0,s),this.setDoc(a),this._floorId=n,this._roomId=null,this._floorMenu=!1,this.fit()}addAreaRooms(t){let e=this.unplacedAreas(t);if(!e.length)return;let n=Bl(t,e,()=>q("room"));this.change((i,o)=>o.rooms.push(...n)),this.fit()}moveFloor(t){if(!this._floorId)return;let e=structuredClone(this._doc),n=Vl(e.floors,this._floorId,t);n&&(e.floors=n,this.setDoc(e))}duplicateFloor(){let t=this.floor;if(!t)return;let e=vc(this._doc,t.id,q,this.t("floor_copy_name",{name:t.name}),to(this._doc.floors,null));if(!e)return;let n=structuredClone(this._doc);n.floors.push(e),this.setDoc(n),this._floorId=e.id,this._roomId=null,this.fit()}deleteFloor(){let t=this.floor;if(!t||!confirm(this.t("delete_floor_confirm",{name:t.name})))return;let e=structuredClone(this._doc);e.floors=e.floors.filter(n=>n.id!==t.id),this.setDoc(e),this._floorId=e.floors[0]?.id??null,this._roomId=null}roomCard(t){let e=this._doc.card_templates??[],n=e.find(i=>i.config.rooms?.length===1&&i.config.rooms[0]===t.id);if(n)this.openSettings("cards",n.id);else{let i=Ki(t.name||this.t("room_card"),e.flatMap(o=>[o.id,...o.aliases??[]]));this.change(o=>{o.card_templates=[...o.card_templates??[],{id:i,name:t.name||i,config:{rooms:[t.id],quality:"low"}}]}),this.openSettings("cards",i)}}deleteRoom(){let t=this._roomId;!t||!this.isAdmin||!this.confirmFixedDelete("room",t)||(this.change((e,n)=>{let i=n.rooms.find(o=>o.id===t);n.rooms=n.rooms.filter(o=>o.id!==t),n.openings=n.openings.filter(o=>o.room_id!==t||o.wall),i&&(n.placements=n.placements.filter(o=>!B([o.x,o.z],i.points)))}),this._roomId=null,this._vertex=null)}duplicateRoom(){let t=this.room;if(!t||!this.isAdmin)return;let e=q("room");this.change((n,i)=>i.rooms.push({...structuredClone(t),id:e,points:t.points.map(([o,s])=>[k(o+.5),k(s+.5)])})),this._roomId=e}roofFixed(t){return!!t&&(!!t.locked||!!this._doc.settings.lock_plan)}renderRoofFloors(){let t=[...this._doc.floors].sort((e,n)=>n.elevation-e.elevation);return t.length<2?b:m`<div class="fp3d-seg fp3d-dev-source">
      ${t.map(e=>m`<button aria-pressed=${e.id===this._floorId} @click=${()=>this._floorId=e.id}>${e.name}</button>`)}
    </div>`}get roofSection(){return this._roofId?this._doc.settings.roof.sections?.find(t=>t.id===this._roofId):void 0}useRoofSections(t=!1){if(!this.isAdmin)return;let e=(this._doc.settings.roof.sections??[]).length>0;t&&e&&!confirm(this.t("roof_regen_confirm"))||(this.change(n=>{n.settings.roof.type="custom",(t||!e)&&(n.settings.roof.sections=qr(n,()=>q("roof")))}),this._roofId=null)}addRoofSection(t,e){if(!this.isAdmin)return;let n=Vp(this._doc,t[0],t[1],e[0],e[1]),i=Math.min(...this._doc.floors.map(c=>c.elevation)),o=n===null,s=k(n??i+2.4),a=o?6:this._doc.settings.roof.pitch||35,l={id:q("roof"),x0:k(t[0]),z0:k(t[1]),x1:k(e[0]),z1:k(e[1]),shape:o?"pent":"gable",axis:e[0]-t[0]>=e[1]-t[1]?"x":"z",eave_a:s,eave_b:s,pitch_a:a,pitch_b:a,base:s,overhang:o?.15:null,...o?{open:!0}:{}};this.change(c=>{c.settings.roof.type="custom",c.settings.roof.sections=[...c.settings.roof.sections??[],l]}),this._roofId=l.id}takeRoofOutline(){let t=this.floor,e=this._roofId;if(!t||!e||!this.isAdmin)return;let[n,i]=[this._doc.settings.wall_exterior,this._doc.settings.wall_interior],o=Ri(t.rooms,t.walls??[],n,i)??Ri(t.rooms,t.walls??[],n,i,!0);if(!o)return;let s=o.map(([a,l])=>[k(a),k(l)]);this.updateRoofSection({shape:"flat",points:s,...Ko(s)})}addDormer(t){let e=this.roofSection;if(!e||!this.isAdmin)return;let n=Cp(e,t,q("roof"));this.change(i=>{i.settings.roof.sections=[...i.settings.roof.sections??[],n]}),this._roofId=n.id}updateRoofSection(t){let e=this._roofId;!e||!this.isAdmin||(t.locked===!1&&(this._fixedHint=!1),this.change(n=>{let i=n.settings.roof.sections?.find(o=>o.id===e);i&&Object.assign(i,t)}))}turnRoofSection(t){let e=this._roofId;!e||!this.isAdmin||this.change(n=>{let i=n.settings.roof.sections??[],o=i.find(c=>c.id===e);if(!o||o.points&&o.points.length>=3)return;let s=t-(o.rotation??0);if(!s)return;let a=o.pivot??[k((o.x0+o.x1)/2),k((o.z0+o.z1)/2)],l=new Set(i.filter(c=>c!==o&&Gr(i,c)===o).map(c=>c.id));n.settings.roof.sections=i.map(c=>{if(c!==o&&!l.has(c.id))return c;let d=Ur(c,s,a);return{...d,x0:k(d.x0),x1:k(d.x1),z0:k(d.z0),z1:k(d.z1),pivot:d.pivot&&[k(d.pivot[0]),k(d.pivot[1])],rotation:k(d.rotation??0)}})})}deleteRoofSection(){let t=this._roofId;!t||!this.isAdmin||(this.change(e=>e.settings.roof.sections=(e.settings.roof.sections??[]).filter(n=>n.id!==t)),this._roofId=null)}duplicateRoofSection(){let t=this.roofSection;if(!t||!this.isAdmin)return;let e={...structuredClone(t),id:q("roof"),x0:k(t.x0+1),x1:k(t.x1+1),z0:k(t.z0+1),z1:k(t.z1+1)};t.pivot&&(e.pivot=[k(t.pivot[0]+1),k(t.pivot[1]+1)]),this.change(n=>n.settings.roof.sections=[...n.settings.roof.sections??[],e]),this._roofId=e.id}renderRoofSections(){let t=this._doc.settings.roof,e=t.type==="custom"?t.sections??[]:[];return z`<g class="fp3d-roof-layer">${e.map((n,i)=>{let o=n.id===this._roofId,s=Gt(n),a=n.shape==="flat"&&n.points&&n.points.length>=3?n.points:null,l=Gr(e,n),c=l?Gt(Wp(l,n)):s,d=(a??[c.at(c.u0,0),c.at(c.u1,0),c.at(c.u1,c.w),c.at(c.u0,c.w)]).map(g=>this.toScreen(g)),p=(g,w)=>{let[y,x]=this.toScreen(g),[M,I]=this.toScreen(w);return z`<line x1=${y} y1=${x} x2=${M} y2=${I} />`},u=n.shape==="flat"||n.shape==="parapet"?null:Br(n,{u0:0,u1:0,a:0,b:0}),h=u?z`${u.ridges.map(([g,w])=>p(s.at(g[0],g[1]),s.at(w[0],w[1])))}`:b,[f,_]=this.toScreen(s.at((s.u0+s.u1)/2,s.w/2)),v=`${this.roofFixed(n)?"\u{1F512} ":""}${i+1} \xB7 ${n.dormer?this.t("roof_dormer"):n.open?this.t("roof_open_short"):this.t(`roof_shape_${n.shape}`)} \xB7 ${this.m(qo(n),1)}`;return z`<g data-roof=${n.id} class=${`fp3d-roof-sec${o?" fp3d-roof-sel":""}`}>
          <polygon points=${d.map(g=>g.join(",")).join(" ")} />
          <g class="fp3d-roof-ridge">${h}</g>
          <text x=${f} y=${_-14}>${v}</text>
        </g>
        ${o&&this.isAdmin&&!this.roofFixed(n)&&a?a.map((g,w)=>{let[y,x]=this.toScreen(g);return z`<g class="fp3d-vertex" data-roof-vertex=${`${n.id}:${w}`}><circle cx=${y} cy=${x} r="16" class="fp3d-hit" /><circle cx=${y} cy=${x} r="6" /></g>`}):b}
        ${o&&this.isAdmin&&!this.roofFixed(n)&&!a?[[0,0],[1,0],[1,1],[0,1]].map(([g,w])=>{let[y,x]=this.toScreen(Ut(ae(n),[g?Math.max(n.x0,n.x1):Math.min(n.x0,n.x1),w?Math.max(n.z0,n.z1):Math.min(n.z0,n.z1)]));return z`<g class="fp3d-vertex" data-roof-corner=${`${n.id}:${g}:${w}`}><circle cx=${y} cy=${x} r="16" class="fp3d-hit" /><circle cx=${y} cy=${x} r="6" /></g>`}):b}`})}</g>`}faceHit(t,e){return t.wall?{u:(e[0]-t.o[0])*t.eu[0]+(e[1]-t.o[2])*t.eu[2],s:Number.NaN}:Qo(t,e)}renderSolarFields(){let t=this._doc.settings.roof.solar??[];if(!t.length)return b;let e=xt(this._doc);return z`<g class="fp3d-solar-layer">${t.map(n=>{let i=qt(this._doc,n,e);if(!i||i.wall&&i.wall.floorId!==this._floorId)return b;let o=n.id===this._solarId,s=b;if(o&&i.unbounded&&this.isAdmin&&!n.locked){let[a,l]=Oi(i,n),c=(n.rotation??0)*Math.PI/180,d=.9+Math.max(...Le(i,n,!0).flatMap(_=>_.corners.map(v=>Math.hypot(v[0]-a,v[2]-l))))*.5,[p,u]=this.toScreen([a,l]),[h,f]=this.toScreen([a+Math.sin(c)*d,l-Math.cos(c)*d]);s=z`<g class="fp3d-rotate" data-solar-turn=${n.id}>
          <line x1=${p} y1=${u} x2=${h} y2=${f} />
          <circle cx=${h} cy=${f} r="16" class="fp3d-hit" />
          <circle cx=${h} cy=${f} r="8" />
          <path d="M${h-4} ${f-1}a4 4 0 1 1 2 3.5" />
        </g>`}return z`<g data-solar=${n.id} class=${`fp3d-solar${o?" fp3d-solar-sel":""}${o&&this._solarPick?" fp3d-solar-pick":""}`}>${Le(i,n,o).map(a=>{let l=i.wall?Math.max(.3,...a.corners.map(d=>(d[0]-i.o[0])*i.n[0]+(d[2]-i.o[2])*i.n[2])):0,c=i.wall?[a.corners[0],a.corners[1]].flatMap((d,p)=>{let u=[d[0],d[2]],h=[d[0]+i.n[0]*l,d[2]+i.n[2]*l];return p===0?[u,h]:[h,u]}):a.corners.map(d=>[d[0],d[2]]);return z`<polygon data-cell=${a.cell} class=${a.skipped?"fp3d-solar-off":""} points=${c.map(d=>this.toScreen(d).join(",")).join(" ")} />`})}</g>${s}`})}</g>`}renderRoofWindows(){let t=this._doc.settings.roof.windows??[];if(!t.length)return b;let e=new Map(xt(this._doc).map(n=>[n.key,n]));return z`<g class="fp3d-roofwin-layer">${t.map(n=>{let i=e.get(n.face),o=i?Xp(i,n):null;return o?z`<g data-roofwin=${n.id} class=${`fp3d-roofwin${n.id===this._roofWinId?" fp3d-roofwin-sel":""}`}><polygon points=${o.map(s=>this.toScreen([s[0],s[2]]).join(",")).join(" ")} /></g>`:b})}</g>`}addRoofWindow(){if(!this.isAdmin)return;let t=xt(this._doc).filter(i=>!i.flat),e=Xo(t,this._doc.settings.north??0)??xt(this._doc)[0];if(!e)return;let n=ia(e,q("rwin"));this.change(i=>i.settings.roof.windows=[...i.settings.roof.windows??[],n]),this._roofWinId=n.id,this._roofId=null}updateRoofWindow(t){let e=this._roofWinId;!e||!this.isAdmin||this.change(n=>{let i=n.settings.roof.windows?.find(s=>s.id===e);if(!i)return;Object.assign(i,t);let o=xt(n).find(s=>s.key===i.face);o&&Object.assign(i,Jn(o,Xn(i)))})}deleteRoofWindow(){let t=this._roofWinId;!t||!this.isAdmin||(this.change(e=>e.settings.roof.windows=(e.settings.roof.windows??[]).filter(n=>n.id!==t)),this._roofWinId=null)}renderRoofWindowList(){let t=this._doc.settings.roof.windows??[],e=new Map(xt(this._doc).map(n=>[n.key,n]));return m`<section>
      <h3>🪟 ${this.t("roof_windows")}</h3>
      <p class="fp3d-sub">${this.t(e.size?"roof_windows_hint":"solar_no_roof")}</p>
      ${t.length?m`<div class="fp3d-room-list">
            ${t.map((n,i)=>{let o=e.get(n.face);return m`<div class="fp3d-row">
                <button class="fp3d-dev-name" @click=${()=>{this._roofWinId=n.id,this._roofId=null}}>
                  <span>${this.t("roof_window")} ${i+1} · ${o?this.faceLabel(o):this.t("solar_face_gone")}</span>
                </button>
              </div>`})}
          </div>`:b}
      <div class="fp3d-actions"><button class="fp3d-btn" ?disabled=${!this.isAdmin||!e.size} @click=${()=>this.addRoofWindow()}>+ ${this.t("roof_window")}</button></div>
    </section>`}renderRoofWindowForm(t){let e=this.isAdmin,n=xt(this._doc),i=l=>this.updateRoofWindow(l),o=(this._doc.settings.roof.windows??[]).findIndex(l=>l.id===t.id)+1,s=this.entityOptions(l=>l.startsWith("cover.")),a=this.entityOptions(l=>tl(l)||Bt(l));return m`<button class="fp3d-btn fp3d-back" @click=${()=>this._roofWinId=null}>‹ ${this.t("roof_sections")}</button>
      <section>
        <div class="fp3d-h3row">
          <h3>🪟 ${this.t("roof_window")} ${o}</h3>
          ${e?m`<button class="fp3d-btn fp3d-fix" aria-pressed=${!!t.locked} title=${this.t("fix_hint")} @click=${()=>i({locked:!t.locked})}>
                ${t.locked?`\u{1F512} ${this.t("unfix")}`:`\u{1F513} ${this.t("fix")}`}
              </button>`:b}
        </div>
        <div class="fp3d-form">
          <label class="fp3d-field fp3d-wide"
            >${this.t("solar_face")}
            <select ?disabled=${!e} @change=${l=>{let c=n.find(d=>d.key===l.target.value);c&&i({...ia(c,t.id),w:t.w,h:t.h,cover:t.cover,contact:t.contact,tilt:t.tilt,window:t.window,name:t.name,float:t.float})}}>
              ${n.map(l=>m`<option value=${l.key} ?selected=${l.key===t.face}>${this.faceLabel(l)}</option>`)}
            </select></label
          >
          ${this.len(this.t("width"),t.w??.78,l=>i({w:Math.max(.3,Math.min(4,k(l)))}),.01,.3)}
          ${this.len(this.t("height_m"),t.h??1.18,l=>i({h:Math.max(.3,Math.min(4,k(l)))}),.01,.3)}
          ${this.len(this.t("solar_u"),t.u,l=>i({u:k(l)}),.05)}
          ${this.len(this.t("solar_v"),t.v,l=>i({v:k(l)}),.05)}
          ${this.entitySelect(this.t("cover_entity"),t.cover??null,void 0,s,l=>i({cover:l==="none"?null:l}))}
          ${this.entitySelect(this.t("contact_entity"),t.contact??null,void 0,a,l=>i({contact:l==="none"?null:l}))}
          ${this.entitySelect(this.t("roof_window_tilt"),t.tilt??null,void 0,a,l=>i({tilt:l==="none"?null:l}))}
          ${this.entitySelect(this.t("roof_window_motor"),t.window??null,void 0,s,l=>i({window:l==="none"?null:l}))}
          <label class="fp3d-field fp3d-wide"
            >${this.t("roof_window_name")}
            <input .value=${t.name??""} ?disabled=${!e} maxlength="64" @change=${l=>i({name:l.target.value.trim()||null})}
          /></label>
        </div>
        <label class="fp3d-check"
          ><input type="checkbox" ?disabled=${!e} .checked=${!!t.float} @change=${l=>i({float:l.target.checked||void 0})} />
          ${this.t("roof_window_float")}</label
        >
        <p class="fp3d-sub">${this.t("roof_window_float_hint")}</p>
        <p class="fp3d-sub">${this.t("roof_window_motor_hint")}</p>
        <p class="fp3d-sub">${this.t("roof_window_hint")}</p>
        ${e?m`<div class="fp3d-actions"><button class="fp3d-btn fp3d-danger" @click=${()=>this.deleteRoofWindow()}>${this.t("delete")}</button></div>`:b}
      </section>`}cableSegments(){if(this.cableCache?.doc===this._doc)return this.cableCache.segs;let t=this._doc,e=new Map((t.settings.roof.solar??[]).map(o=>[o.id,0])),n={grid:0,solar:0,battery:0,soc:null,tariff:null,consumption:0},i=[];try{i=uh({building:t,consumers:[],summary:n,fieldPower:e}).filter(o=>o.key)}catch{i=[]}return this.cableCache={doc:t,segs:i},i}cableKeys(){let t=[...new Set(this.cableSegments().map(n=>n.key))],e=n=>n.startsWith("solar:")?0:n.startsWith("inv:")?1:n.startsWith("bat:")?2:3;return t.sort((n,i)=>e(n)-e(i)||n.localeCompare(i))}cableLabel(t){let e=a=>{let l=this._doc.floors.flatMap(c=>c.furniture).find(c=>c.id===a);return l?l.name||this.t(`furn_${l.type}`):"?"},n=this._doc.floors.flatMap(a=>a.furniture).find(a=>a.type==="meter"),i=is(this._doc)?this.t("energy_hub"):n?n.name||this.t("furn_meter"):this.t("energy_meter");if(t==="grid")return`${i} \u2192 ${this.t("furn_grid_point")}`;let[o,s]=[t.slice(0,t.indexOf(":")),t.slice(t.indexOf(":")+1)];if(o==="solar"){let a=this._doc.settings.roof.solar??[],l=a.findIndex(d=>d.id===s);return`${a[l]?.name||`${this.t("solar_field")} ${l+1}`} \u2192 ${this.t("furn_inverter")}`}return o==="inv"?`${e(s)} \u2192 ${da(this._doc,s)?this.t("furn_grid_point"):i}`:`${this.t("furn_inverter")} \u2194 ${e(s)}`}layCable(t){if(!this.isAdmin||!this._floorId)return;let e=[];for(let o of this.cableSegments().filter(s=>s.key===t))for(let s of[o.a,o.b]){let a=[k(s[0]),k(s[2])],l=e[e.length-1];(!l||Math.hypot(l[0]-a[0],l[1]-a[1])>.05)&&e.push(a)}let n=e.length>2?e.slice(1,-1):e,i=this._floorId;this.change(o=>{o.settings.roof.cables=[...(o.settings.roof.cables??[]).filter(s=>s.id!==t),{id:t,floor_id:i,points:n.length?n:[e[0]??[0,0]],height:.03}]}),this._cableId=t}renderCables(){if(!kt("energy_pro"))return b;let t=this.cableSegments();if(!t.length)return b;let e=t.filter(s=>s.floorId===this._floorId),n=this._doc.settings.roof.cables??[],i=this._cableId,o=[...new Set(t.map(s=>s.key))];return z`<g class="fp3d-cable-layer">${o.map(s=>{let a=n.find(v=>v.id===s),l=`fp3d-cable fp3d-cable-${s.split(":")[0]}${a?" fp3d-cable-laid":""}${s===i?" fp3d-cable-sel":""}`,c=t.filter(v=>v.key===s),d=e.filter(v=>v.key===s).map(v=>{let g=this.toScreen([v.a[0],v.a[2]]),w=this.toScreen([v.b[0],v.b[2]]);return z`<line x1=${g[0]} y1=${g[1]} x2=${w[0]} y2=${w[1]} />`});if(!(a&&s===i&&a.floor_id===this._floorId&&!a.locked))return d.length?z`<g class=${l} data-cable=${s}><g class="fp3d-cable-hit">${d}</g>${d}</g>`:b;let p=c[0],u=c[c.length-1],h=[this.toScreen([p.a[0],p.a[2]]),...a.points.map(v=>this.toScreen(v)),this.toScreen([u.b[0],u.b[2]])],f=h.slice(0,-1).map((v,g)=>z`<line class="fp3d-cable-piece" data-cable-line=${s} data-cable-seg=${g} x1=${v[0]} y1=${v[1]} x2=${h[g+1][0]} y2=${h[g+1][1]} />`),_=a.points.map((v,g)=>{let w=this.toScreen(v);return z`<g class="fp3d-vertex" data-cable-pt=${`${s}:${g}`}><circle cx=${w[0]} cy=${w[1]} r="16" class="fp3d-hit" /><circle cx=${w[0]} cy=${w[1]} r="6" /></g>`});return z`<g class=${l} data-cable=${s}>${d}${f}${_}</g>`})}</g>`}renderCableSettings(){let t=this.cableKeys();if(!t.length)return b;let e=this.isAdmin,n=this._doc.settings.roof.cables??[],i=this._cableId?n.find(o=>o.id===this._cableId):void 0;return m`<section>
      <h3>〰 ${this.t("cables_title")}</h3>
      <p class="fp3d-sub">${this.t("cables_hint")}</p>
      <div class="fp3d-room-list">
        ${t.map(o=>m`<div class="fp3d-row">
            <button
              class="fp3d-dev-name ${o===this._cableId?"fp3d-sel":""}"
              @click=${()=>{this._cableId=o===this._cableId?null:o;let s=n.find(a=>a.id===o);this._cableId&&s&&this._doc.floors.some(a=>a.id===s.floor_id)&&(this._floorId=s.floor_id)}}
            >
              <span>${this.cableLabel(o)}${n.some(s=>s.id===o)?m` <em class="fp3d-sub">· ${this.t("cable_laid")}</em>`:b}</span>
            </button>
          </div>`)}
      </div>
      ${this._cableId?m`<div class="fp3d-actions">
              ${i?m`<button class="fp3d-btn fp3d-fix" aria-pressed=${!!i.locked} title=${this.t("fix_hint")} ?disabled=${!e} @click=${()=>this.change(o=>{let s=o.settings.roof.cables?.find(a=>a.id===i.id);s&&(s.locked=!s.locked)})}>
                      ${i.locked?`\u{1F512} ${this.t("unfix")}`:`\u{1F513} ${this.t("fix")}`}
                    </button>
                    <button class="fp3d-btn" ?disabled=${!e} @click=${()=>this.change(o=>o.settings.roof.cables=(o.settings.roof.cables??[]).filter(s=>s.id!==this._cableId))}>${this.t("cable_auto")}</button>`:m`<button class="fp3d-btn fp3d-primary" ?disabled=${!e||!this._floorId} @click=${()=>this.layCable(this._cableId)}>${this.t("cable_lay")}</button>`}
            </div>
            ${i?m`<div class="fp3d-form">
                    ${this.len(this.t("cable_height"),i.height,o=>this.change(s=>{let a=s.settings.roof.cables?.find(l=>l.id===i.id);a&&(a.height=Math.min(30,Math.max(0,k(o))))}),.05,0)}
                  </div>
                  <p class="fp3d-sub">${i.floor_id===this._floorId?this.t("cable_points_hint"):this.t("cable_other_floor",{floor:this._doc.floors.find(o=>o.id===i.floor_id)?.name??""})}</p>`:b}`:b}
    </section>`}renderEnergyMarkers(){let t=this.floor;if(!t)return b;let e={inverter:"\u26A1",home_battery:"\u{1F50B}",wallbox:"\u{1F50C}",meter:"\u{1F4DF}",grid_point:"\u{1F3C1}"},n=this._doc.settings.roof.hologram,i=kt("energy_pro")&&n?.place==="free"&&Number.isFinite(n.x)&&Number.isFinite(n.z)?this.toScreen([n.x,n.z]):null;return z`<g class="fp3d-energy-markers">${i?z`<g data-holo-pt="1" class="fp3d-energy-marker fp3d-holo-pt">
          <circle cx=${i[0]} cy=${i[1]} r="17" />
          <text x=${i[0]} y=${i[1]+6} class="fp3d-energy-icon">◈</text>
          <text x=${i[0]} y=${i[1]+32} class="fp3d-energy-name">${this.t("holo_settings")}</text>
          <title>${this.t("holo_place_free")}</title>
        </g>`:b}${t.furniture.filter(o=>Fe.includes(o.type)).map(o=>{let[s,a]=this.toScreen([o.x,o.z]),l=o.id===this._furnitureId;return z`<g data-energy-device=${o.id} class=${`fp3d-energy-marker${l?" fp3d-energy-marker-sel":""}`}>
          <circle cx=${s} cy=${a} r="17" />
          <text x=${s} y=${a+6} class="fp3d-energy-icon">${e[o.type]??"\u26A1"}</text>
          ${l?z`<text x=${s} y=${a+32} class="fp3d-energy-name">${this.t(`furn_${o.type}`)}</text>`:b}
          <title>${this.t(`furn_${o.type}`)}</title>
        </g>`})}</g>`}faceLabel(t){if(t.key===tn)return this.t("solar_ground");if(t.wall){let{floorId:o,room:s,edge:a,free:l}=t.wall,c=this._doc.floors.find(u=>u.id===o),d=c?.rooms.find(u=>u.id===s),p=l?this.t("solar_wall_free"):d?`${d.name}${a!=null?` ${a+1}\u2013${(a+1)%d.points.length+1}`:""}`:"";return`${this.t("solar_wall")} ${c?.name??""} \xB7 ${p?`${p} \xB7 `:""}${this.t(`compass_${na(t,this._doc.settings.north??0)}`)} \xB7 ${this.m(t.lu,2)}`}let e=this._doc.settings.roof.sections??[],n=t.section?this.t("solar_section",{n:e.findIndex(o=>o.id===t.section)+1}):this.t("solar_main");if(t.flat)return`${n} \xB7 ${this.t("solar_flat")}`;let i=t.side==="c"||t.side==="d"?` \xB7 ${this.t("roof_shape_hip")}`:"";return`${n} \xB7 ${this.t(`compass_${na(t,this._doc.settings.north??0)}`)} \xB7 ${Math.round(t.pitch)}\xB0${i}`}addSolarField(){if(!this.isAdmin)return;let t=xt(this._doc),e=new Set((this._doc.settings.roof.solar??[]).map(s=>s.face)),n=this._doc.settings.north??0,i=Xo(t.filter(s=>!e.has(s.key)),n)??Xo(t,n);if(!i)return;let o=Jo(i,q("pv"));this.change(s=>s.settings.roof.solar=[...s.settings.roof.solar??[],o]),this._solarId=o.id,this._roofId=null}selectSolar(t){this._solarId=t,this._roofId=null;let e=this._doc.settings.roof.solar?.find(n=>n.id===t);e?.face.startsWith("wall:")&&(this._floorId=e.face.split(":")[1])}addWallField(){if(!this.isAdmin)return;let t=this._floorId??this._doc.floors[0]?.id,e=t?Up(this._doc,q("pv"),t):null;e&&(this.change(n=>n.settings.roof.solar=[...n.settings.roof.solar??[],e]),this._solarId=e.id)}addGroundField(){if(!this.isAdmin)return;let t=Jr(this._doc,q("pv"));this.change(e=>e.settings.roof.solar=[...e.settings.roof.solar??[],t]),this._solarId=t.id}updateSolar(t){let e=this._solarId;!e||!this.isAdmin||(t.locked===!1&&(this._fixedHint=!1),this.change(n=>{let i=n.settings.roof.solar?.find(s=>s.id===e);if(!i)return;Object.assign(i,t);let o=qt(n,i);o&&Object.assign(i,Jn(o,i))}))}setSolarString(t){let e=this._solarId;!e||!this.isAdmin||this.change(n=>{let i=n.settings.roof,o=i.solar?.find(a=>a.id===e);if(!o)return;if(t==="new"){let a=i.strings??[],l={id:q("str"),name:this.t("solar_string_n",{n:a.length+1}),entity:o.entity??null,inverter:null};i.strings=[...a,l],o.string=l.id}else o.string=t;let s=new Set((i.solar??[]).map(a=>a.string).filter(Boolean));i.strings=(i.strings??[]).filter(a=>s.has(a.id))})}updateSolarString(t){let n=this._doc.settings.roof.solar?.find(i=>i.id===this._solarId)?.string;!n||!this.isAdmin||this.change(i=>{let o=i.settings.roof.strings?.find(s=>s.id===n);o&&Object.assign(o,t)})}toggleSolarCell(t){this.updateSolarField(e=>{let n=new Set(e.skip??[]);n.has(t)?n.delete(t):n.add(t),e.skip=n.size?[...n].sort():null})}updateSolarField(t){let e=this._solarId;!e||!this.isAdmin||this.change(n=>{let i=n.settings.roof.solar?.find(o=>o.id===e);i&&t(i)})}deleteSolar(){let t=this._solarId;!t||!this.isAdmin||(this.change(e=>{let n=e.settings.roof;n.solar=(n.solar??[]).filter(o=>o.id!==t);let i=new Set(n.solar.map(o=>o.string).filter(Boolean));n.strings=(n.strings??[]).filter(o=>i.has(o.id))}),this._solarId=null)}renderSolarList(){let t=this._doc.settings.roof.solar??[],e=xt(this._doc),n=new Map(t.map(o=>[o.id,qt(this._doc,o,e)])),i=this.isAdmin;return m`<section>
      ${this.renderRoofFloors()}
      <h3>☀ ${this.t("solar_fields")}</h3>
      <p class="fp3d-sub">${this.t(e.length?"solar_hint":"solar_no_roof")}</p>
      ${t.length?m`<div class="fp3d-room-list">
            ${t.map((o,s)=>{let a=n.get(o.id),l=a?Le(a,o).length:0;return m`<div class="fp3d-row">
                <button
                  class="fp3d-dev-name"
                  @click=${()=>this.selectSolar(o.id)}
                >
                  <span>${o.name||`${this.t("solar_field")} ${s+1}`} · ${a?this.faceLabel(a):this.t("solar_face_gone")} · ${this.t("solar_summary",{n:l,kwp:Jt(this.hass,l*(o.wp??400)/1e3,1)})}</span>
                </button>
              </div>`})}
          </div>`:b}
      <div class="fp3d-actions">
        <button class="fp3d-btn fp3d-primary" ?disabled=${!i||!e.length} @click=${()=>this.addSolarField()}>+ ${this.t("solar_add")}</button>
        <button class="fp3d-btn" ?disabled=${!i} @click=${()=>this.addGroundField()}>+ ${this.t("solar_add_ground")}</button>
        <button class="fp3d-btn" ?disabled=${!i||!this._floorId} @click=${()=>this.addWallField()}>+ ${this.t("solar_add_wall")}</button>
      </div>
      ${(this._doc.settings.roof.strings??[]).length?m`<h4 class="fp3d-lib-head">${this.t("solar_strings")}</h4>
            ${(this._doc.settings.roof.strings??[]).map(o=>{let s=t.filter(d=>d.string===o.id),a=s.map(d=>n.get(d.id)?Le(n.get(d.id),d).length:0),l=a.reduce((d,p)=>d+p,0),c=s.reduce((d,p,u)=>d+a[u]*(p.wp??400)/1e3,0);return m`<p class="fp3d-sub">🔗 <b>${o.name}</b> · ${this.t("solar_string_sum",{fields:s.length,n:l,kwp:Jt(this.hass,c,1)})}</p>`})}`:b}
    </section>`}renderSolarForm(t){let e=this.isAdmin,n=xt(this._doc),i=Ee(this._doc),o=qt(this._doc,t,n),s=t.face===tn,a=o?Le(o,t).length:0,l=Fi(t),c=l.reduce((h,f)=>h+f,0)-(t.skip?.length??0),d=this.entityOptions(h=>this.isPowerSensor(h)),p=h=>this.updateSolar(h),u=(this._doc.settings.roof.solar??[]).findIndex(h=>h.id===t.id)+1;return m`<button class="fp3d-btn fp3d-back" @click=${()=>this._solarId=null}>‹ ${this.t("solar_fields")}</button>
      <section>
        ${this.renderRoofFloors()}
        <div class="fp3d-h3row">
          <h3>☀ ${t.name||`${this.t("solar_field")} ${u}`}</h3>
          ${e?m`<button class="fp3d-btn fp3d-fix" aria-pressed=${!!t.locked} title=${this.t("fix_hint")} @click=${()=>this.updateSolar({locked:!t.locked})}>
                ${t.locked?`\u{1F512} ${this.t("unfix")}`:`\u{1F513} ${this.t("fix")}`}
              </button>`:b}
        </div>
        <div class="fp3d-form">
          <label class="fp3d-field fp3d-wide"
            >${this.t("solar_name")}
            <input
              type="text"
              ?disabled=${!e}
              .value=${t.name??""}
              placeholder=${this.t("solar_name_hint")}
              @change=${h=>p({name:h.target.value.trim()||null})}
          /></label>
          <label class="fp3d-field fp3d-wide"
            >${this.t("solar_face")}
            <select
              ?disabled=${!e}
              @change=${h=>{let f=h.target.value,_={portrait:t.portrait,look:t.look,name:t.name,string:t.string,entity:t.entity,module_w:t.module_w,module_h:t.module_h,wp:t.wp};f===tn&&p({...Jr(this._doc,t.id),..._,rows:t.rows,cols:t.cols});let v=n.find(w=>w.key===f);v&&p(ea(v,{...t,..._}));let g=i.find(w=>w.key===f);g&&p(ea(g,{...t,..._,rows:1}))}}
            >
              ${o?b:m`<option selected>${this.t("solar_face_gone")}</option>`}
              ${n.map(h=>m`<option value=${h.key} ?selected=${h.key===t.face}>${this.faceLabel(h)}</option>`)}
              <option value=${tn} ?selected=${s}>${this.t("solar_ground")}</option>
              ${i.map(h=>m`<option value=${h.key} ?selected=${h.key===t.face}>${this.faceLabel(h)}</option>`)}
            </select></label
          >
          ${this.num(this.t("solar_rows"),l.length,h=>{let f=Math.max(1,Math.min(40,Math.round(h)));p(t.layout?.length?{layout:Array.from({length:f},(_,v)=>t.layout[v]??t.layout[t.layout.length-1]),rows:f}:{rows:f})},1,1)}
          <label class="fp3d-field"
            >${this.t("solar_cols")}
            <input
              type="text"
              inputmode="numeric"
              ?disabled=${!e}
              .value=${t.layout?.length?t.layout.join(", "):String(t.cols)}
              title=${this.t("solar_cols_hint")}
              @change=${h=>{let f=h.target.value.split(/[,;\s]+/).map(_=>parseInt(_,10)).filter(_=>Number.isFinite(_)&&_>=0);f.length&&(f.length===1?p({cols:Math.max(1,Math.min(60,f[0])),layout:null,skip:null}):p({layout:f.slice(0,40).map(_=>Math.min(60,_)),rows:Math.min(40,f.length),cols:Math.max(1,...f),skip:null}))}}
          /></label>
        </div>
        <p class="fp3d-sub">
          ${o&&!o.unbounded?m`${this.t("solar_face_size",{w:Jt(this.hass,o.lu,1),h:Jt(this.hass,o.ls,1)})} · `:b}${this.t("solar_cols_hint")}
        </p>
        ${t.layout?.length&&new Set(t.layout).size>1?m`<div class="fp3d-seg fp3d-dev-source">
              ${["left","center","right"].map(h=>m`<button aria-pressed=${(t.align??"left")===h} ?disabled=${!e} @click=${()=>p({align:h})}>${this.t(`solar_align_${h}`)}</button>`)}
            </div>`:b}
        <div class="fp3d-seg fp3d-dev-source">
          <button aria-pressed=${t.portrait!==!1} ?disabled=${!e} @click=${()=>p({portrait:!0})}>${this.t("solar_portrait")}</button>
          <button aria-pressed=${t.portrait===!1} ?disabled=${!e} @click=${()=>p({portrait:!1})}>${this.t("solar_landscape")}</button>
        </div>
        <div class="fp3d-seg fp3d-dev-source">
          <button aria-pressed=${t.look!=="blue"} ?disabled=${!e} @click=${()=>p({look:"black"})}>${this.t("solar_look_black")}</button>
          <button aria-pressed=${t.look==="blue"} ?disabled=${!e} @click=${()=>p({look:"blue"})}>${this.t("solar_look_blue")}</button>
        </div>
        <div class="fp3d-form">
          ${this.len(this.t("solar_module_w"),t.module_w??1.13,h=>p({module_w:Math.max(.3,Math.min(3,k(h)))}),.01,.3)}
          ${this.len(this.t("solar_module_h"),t.module_h??1.72,h=>p({module_h:Math.max(.3,Math.min(3,k(h)))}),.01,.3)}
          ${this.num(this.t("solar_wp"),t.wp??400,h=>p({wp:Math.max(50,Math.min(1500,Math.round(h)))}),5,50)}
        </div>
        <div class="fp3d-actions">
          <button class="fp3d-btn" aria-pressed=${this._solarPick} ?disabled=${!e} @click=${()=>this._solarPick=!this._solarPick}>${this._solarPick?"\u2713 ":""}${this.t("solar_pick")}</button>
          ${t.skip?.length?m`<button class="fp3d-btn" ?disabled=${!e} @click=${()=>p({skip:null})}>${this.t("solar_pick_all")}</button>`:b}
        </div>
        ${this._solarPick?m`<p class="fp3d-sub">${this.t("solar_pick_hint")}</p>`:b}
        <div class="fp3d-form">
          ${s?m`${this.len(this.t("solar_base"),t.base??0,h=>p({base:h>.001?Math.min(60,k(h)):null}),.05,0)}
                ${this.num(this.t("solar_rotation"),t.rotation??0,h=>p(zi(this._doc,t,h)),5)}
                <div class="fp3d-actions">
                  <button class="fp3d-chip" ?disabled=${!e} @click=${()=>p(zi(this._doc,t,(t.rotation??0)-15))}>↺ 15°</button>
                  <button class="fp3d-chip" ?disabled=${!e} @click=${()=>p(zi(this._doc,t,(t.rotation??0)+15))}>↻ 15°</button>
                </div>`:m`${this.len(this.t("solar_u"),t.u,h=>p({u:k(h)}),.05)} ${this.num(this.t(o?.wall?"solar_v_wall":"solar_v"),t.v,h=>p({v:k(h)}),.05)}`}
          ${o?.wall?m`${this.num(this.t("solar_tilt_wall"),t.tilt??0,h=>p({tilt:Math.max(0,Math.min(90,Math.round(h)))}),5,0)}
                <label class="fp3d-check fp3d-wide"
                  ><input type="checkbox" ?disabled=${!e} .checked=${!!t.flip} @change=${h=>p({flip:h.target.checked})} />
                  ${this.t("solar_flip_wall")}</label
                >`:b}
          ${o?.flat?m`${this.num(this.t("solar_tilt"),t.tilt??15,h=>p({tilt:Math.max(0,Math.min(45,Math.round(h)))}),1,0)}
                <label class="fp3d-check fp3d-wide"
                  ><input type="checkbox" ?disabled=${!e} .checked=${!!t.flip} @change=${h=>p({flip:h.target.checked})} />
                  ${this.t("solar_flip")}</label
                >`:b}
        </div>
        <p class="fp3d-sub">
          ${this.t("solar_summary",{n:a,kwp:Jt(this.hass,a*(t.wp??400)/1e3,1)})}${a<c?m` · <b>${this.t("solar_partial",{n:a,total:c})}</b>`:b}
        </p>
        <h4 class="fp3d-lib-head">🔗 ${this.t("solar_string")}</h4>
        <div class="fp3d-form">
          <label class="fp3d-field fp3d-wide"
            >${this.t("solar_string")}
            <select ?disabled=${!e} @change=${h=>{let f=h.target.value;this.setSolarString(f===""?null:f)}}>
              <option value="" ?selected=${!t.string}>${this.t("solar_string_none")}</option>
              ${(this._doc.settings.roof.strings??[]).map(h=>m`<option value=${h.id} ?selected=${h.id===t.string}>${h.name}</option>`)}
              <option value="new">+ ${this.t("solar_string_new")}</option>
            </select></label
          >
          ${(()=>{let h=this._doc.settings.roof.strings?.find(g=>g.id===t.string);if(!h)return this.entitySelect(this.t("solar_entity"),t.entity??null,void 0,d,g=>p({entity:g==="none"?null:g}));let f=this.hass?mn(this.hass,this._doc.floors):null,_=g=>this._doc.floors.flatMap(w=>w.furniture.filter(y=>y.type===g).map(y=>({m:y,fl:w}))).map(({m:w,fl:y},x)=>{let M=f?.get(w.id)?.entity,I=w.name?.trim()||(M&&this.hass?ht(this.hass,M):"");return{id:w.id,label:`${I||`${this.t(`furn_${g}`)} ${x+1}`} \xB7 ${y.name}`}}),v=[..._("inverter"),..._("home_battery")];return m`<label class="fp3d-field fp3d-wide"
                >${this.t("solar_string_name")}
                <input type="text" ?disabled=${!e} .value=${h.name} @change=${g=>this.updateSolarString({name:g.target.value.trim()||h.name})}
              /></label>
              ${this.entitySelect(this.t("solar_string_entity"),h.entity??null,void 0,d,g=>this.updateSolarString({entity:g==="none"?null:g}))}
              <label class="fp3d-field fp3d-wide"
                >${this.t("solar_string_inverter")}
                <select ?disabled=${!e} @change=${g=>this.updateSolarString({inverter:g.target.value||null})}>
                  <option value="" ?selected=${!h.inverter}>${this.t(v.length?"solar_string_inverter_none":"solar_string_inverter_missing")}</option>
                  ${v.map(g=>m`<option value=${g.id} ?selected=${g.id===h.inverter}>${g.label}</option>`)}
                </select></label
              >`})()}
        </div>
        <p class="fp3d-sub">${this.t("solar_string_hint")}</p>
        <p class="fp3d-sub">${this.t("solar_form_hint")}</p>
        ${e?m`<div class="fp3d-actions">
              <button class="fp3d-btn" ?disabled=${!o} @click=${()=>o&&p({...Jo(o,t.id),portrait:t.portrait})}>${this.t("solar_fit")}</button>
              <button class="fp3d-btn fp3d-danger" @click=${()=>this.deleteSolar()}>${this.t("delete")}</button>
            </div>`:b}
      </section>`}renderRoofPanel(){let t=this._doc.settings.roof,e=this.isAdmin,n=t.type==="custom"?this.roofSection:void 0,i=this._roofWinId?t.windows?.find(s=>s.id===this._roofWinId):void 0;if(i)return this.renderRoofWindowForm(i);if(n)return this.renderRoofSectionForm(n);let o=t.type==="custom"?t.sections??[]:[];return m`${this.renderRoofBasics()}
    <section>
      ${this.renderRoofFloors()}
      <h3>${this.t("roof_sections")}</h3>
      <p class="fp3d-sub">${this.t("roof_sections_hint")}</p>
      ${t.type!=="custom"?m`<div class="fp3d-actions"><button class="fp3d-btn fp3d-primary" ?disabled=${!e} @click=${()=>this.useRoofSections()}>${this.t("roof_sections_start")}</button></div>`:m`<div class="fp3d-room-list">
              ${o.map((s,a)=>m`<div class="fp3d-row">
                  <button class="fp3d-dev-name" @click=${()=>this._roofId=s.id}>
                    <span>${a+1} · ${s.dormer?this.t("roof_dormer"):this.t(`roof_shape_${s.shape}`)} · ${this.m(Math.abs(s.x1-s.x0),1)} × ${this.m(Math.abs(s.z1-s.z0),1)} · ${this.t("roof_ridge_height")} ${this.m(qo(s),1)}</span>
                  </button>
                </div>`)}
            </div>
            <div class="fp3d-actions">
              <button class="fp3d-btn" ?disabled=${!e} @click=${()=>this.useRoofSections(!0)}>${this.t("roof_sections_regen")}</button>
              <button class="fp3d-btn" ?disabled=${!e} @click=${()=>this.change(s=>s.settings.roof.type="gable")}>${this.t("roof_sections_off")}</button>
            </div>`}
    </section>
    ${this.renderRoofWindowList()}`}renderEnergyPanel(){let t=this._solarId?this._doc.settings.roof.solar?.find(i=>i.id===this._solarId):void 0;if(t)return this.renderSolarForm(t);let e=this._furnitureId?this.floor?.furniture.find(i=>i.id===this._furnitureId&&Fe.includes(i.type)):void 0;if(e)return m`<button class="fp3d-btn fp3d-back" @click=${()=>this.selectItem("furniture",null)}>‹ ${this.t("tool_energy")}</button>
        ${this.renderFurnitureForm(e)}`;let n=kt("energy_pro");return m`${this.renderEnergyChecklist()}${this.renderSolarList()}${this.renderEnergyDevices()}${this.renderEnergyBalance()}${n?this.renderCableSettings():b}${n?this.renderHologramSettings():b}${this.renderProCard()}`}renderHologramSettings(){let t=this._doc.settings.roof.solar??[],e=this.isAdmin,n=this._doc.settings.roof.hologram??eo,i=n.place==="free",o=l=>this.change(c=>c.settings.roof.hologram={...c.settings.roof.hologram??eo,...l}),s=(l,c)=>l.name||`${this.t("solar_field")} ${c+1}`,a=()=>{let l=-1/0,c=1/0,d=-1/0;for(let u of this._doc.floors)for(let h of u.rooms)for(let[f,_]of h.points)l=Math.max(l,f),c=Math.min(c,_),d=Math.max(d,_);let p=Number.isFinite(l);o({place:"free",x:n.x??(p?k(l+2):0),z:n.z??(p?k((c+d)/2):0),height:n.height??3})};return m`<section>
      <h3>◈ ${this.t("holo_settings")}</h3>
      <p class="fp3d-sub">${this.t("holo_settings_hint")}</p>
      <div class="fp3d-form">
        <label class="fp3d-field fp3d-wide"
          >${this.t("holo_place")}
          <select ?disabled=${!e} @change=${l=>l.target.value==="free"?a():o({place:"field"})}>
            <option value="field" ?selected=${!i}>${this.t("holo_place_field")}</option>
            <option value="free" ?selected=${i}>${this.t("holo_place_free")}</option>
          </select>
        </label>
        ${i?m`<p class="fp3d-sub fp3d-wide">${this.t("holo_free_hint")}</p>
              ${this.len("X (m)",n.x??0,l=>o({x:k(l)}),.25)} ${this.len("Z (m)",n.z??0,l=>o({z:k(l)}),.25)}
              ${this.len(this.t("holo_height"),n.height??3,l=>o({height:Math.min(60,Math.max(0,k(l)))}),.25,0)}`:t.length?m`<label class="fp3d-field fp3d-wide"
                >${this.t("holo_field")}
                <select ?disabled=${!e} @change=${l=>o({field:l.target.value||null})}>
                  <option value="" ?selected=${!n.field}>${this.t("holo_field_auto")}</option>
                  ${t.map((l,c)=>m`<option value=${l.id} ?selected=${l.id===n.field}>${s(l,c)}</option>`)}
                </select>
              </label>
              ${this.len(this.t("holo_right"),n.right,l=>o({right:Math.min(30,Math.max(-30,k(l)))}),.25)}
              ${this.len(this.t("holo_up"),n.up,l=>o({up:Math.min(30,Math.max(-30,k(l)))}),.25)}`:m`<p class="fp3d-sub fp3d-wide">${this.t("holo_no_field")}</p>`}
        ${this.num(this.t("holo_size"),n.size,l=>o({size:Math.min(3,Math.max(.3,k(l)))}),.1,.3)}
        ${this.num(this.t("holo_device_min_w"),n.device_min_w??0,l=>o({device_min_w:Math.max(0,Math.round(l))}),1,0)}
        <label class="fp3d-check fp3d-wide" title=${this.t("holo_device_house_hint")}
          ><input type="checkbox" .checked=${n.device_house!==!1} ?disabled=${!e} @change=${l=>o({device_house:l.target.checked?void 0:!1})} />
          ${this.t("holo_device_house")}</label
        >
        <label class="fp3d-check fp3d-wide" title=${this.t("holo_device_room_hint")}
          ><input type="checkbox" .checked=${!!n.device_room} ?disabled=${!e} @change=${l=>o({device_room:l.target.checked||void 0})} />
          ${this.t("holo_device_room")}</label
        >
        <label class="fp3d-check fp3d-wide" title=${this.t("holo_plant_floor_hint")}
          ><input type="checkbox" .checked=${!!n.plant_floor} ?disabled=${!e} @change=${l=>o({plant_floor:l.target.checked||void 0})} />
          ${this.t("holo_plant_floor")}</label
        >
        <label class="fp3d-check fp3d-wide" title=${this.t("holo_mirror_hint")}
          ><input type="checkbox" .checked=${n.mirror!==!1} ?disabled=${!e} @change=${l=>o({mirror:l.target.checked?void 0:!1})} />
          ${this.t("holo_mirror")}</label
        >
      </div>
    </section>`}isPowerSensor(t){if(!Bt(t))return!1;let e=this.hass?.states[t]?.attributes;return e?.device_class==="power"||e?.unit_of_measurement==="W"||e?.unit_of_measurement==="kW"}devicePower(t,e){return t.power&&t.power!=="none"?t.power:e.get(t.id)?.power??null}renderEnergyChecklist(){let t=this._doc,e=this.hass?mn(this.hass,t.floors):new Map,n=t.floors.flatMap(g=>g.furniture.map(w=>({m:w,fl:g}))),i=g=>n.filter(w=>w.m.type===g),o=g=>{this._floorId=g.fl.id,this._solarId=null,this.selectItem("furniture",g.m.id),this.showPoint(g.m.x,g.m.z)},s=t.settings.roof.solar??[],a=i("meter"),l=i("inverter"),c=i("home_battery"),d=i("grid_point"),p=!!t.energy.grid||a.some(g=>this.devicePower(g.m,e)),u=is(t)?t.energy.meter:null,h=!!t.energy.solar||l.length>0&&l.every(g=>this.devicePower(g.m,e)),f=c.every(g=>this.devicePower(g.m,e)&&g.m.soc&&g.m.soc!=="none")||!!t.energy.battery,_=[{state:s.length?"ok":"todo",label:this.t(s.length?"chk_solar":"chk_solar_add"),action:s.length?()=>this._solarId=s[0].id:()=>this.addSolarField()},a.length?{state:p?"ok":"todo",label:this.t(p?"chk_meter":"chk_meter_sensor"),action:()=>o(a[0])}:u?{state:"ok",label:this.t("chk_hub"),action:()=>(this._floorId=u.floor_id,this.showPoint(u.x,u.z))}:{state:"todo",label:this.t("chk_meter_add"),action:()=>this.addEnergyDevice("meter")},l.length?{state:h?"ok":"todo",label:this.t(h?"chk_inverter":"chk_inverter_sensor"),action:()=>o(l.find(g=>!this.devicePower(g.m,e))??l[0])}:{state:"todo",label:this.t("chk_inverter_add"),action:()=>this.addEnergyDevice("inverter")},c.length?{state:f?"ok":"todo",label:this.t(f?"chk_battery":"chk_battery_sensor"),action:()=>o(c[0])}:{state:"opt",label:this.t("chk_battery_opt"),action:()=>this.addEnergyDevice("home_battery")},d.length?{state:"ok",label:this.t("chk_grid"),action:()=>o(d[0])}:{state:"opt",label:this.t("chk_grid_opt"),action:()=>this.addEnergyDevice("grid_point")},{state:"ok",label:this.t("chk_pro_active")}],v=_.filter(g=>g.state==="ok").length;return m`<section class="fp3d-checklist">
      <h3>☑ ${this.t("chk_title")} <span class="fp3d-sub">${v}/${_.length}</span></h3>
      <p class="fp3d-sub">${this.t("chk_hint")}</p>
      ${_.map(g=>m`<button class="fp3d-chk fp3d-chk-${g.state}" ?disabled=${!this.isAdmin&&!!g.action&&g.state!=="ok"} @click=${g.action}><span>${g.state==="ok"?"\u2713":g.state==="todo"?"\u25CB":"\xB7"}</span>${g.label}</button>`)}
    </section>`}renderHelpLinks(){return m`<section class="fp3d-help">
      <h3>${this.t("help_title")}</h3>
      <p class="fp3d-sub">${this.t("help_hint")}</p>
      <div class="fp3d-actions">
        <a class="fp3d-btn" href="https://github.com/Samurai9393/HomePlan3D-main/issues/new/choose" target="_blank" rel="noopener">🐞 ${this.t("help_issue")}</a>
        <a class="fp3d-btn" href="https://github.com/Samurai9393/HomePlan3D-main/discussions/categories/ideas" target="_blank" rel="noopener">💡 ${this.t("help_idea")}</a>
      </div>
    </section>`}renderProCard(){return kt("energy_pro")?m`<section class="fp3d-teaser fp3d-teaser-on">
      <div class="fp3d-teaser-head"><b>✓ ${this.t("energy_pro_active")}</b></div>
      <p class="fp3d-sub">${this.t("energy_pro_active_hint")}</p>
    </section>`:b}addEnergyDevice(t){let e=this.floor;if(!e||!this.isAdmin)return;if(t==="grid_point"){let w=ns(this._doc),[y,x,M]=Ct(t),[I,$]=w?w.end:this.toWorld(this._size.w/2,this._size.h/2),A={id:q("furniture"),type:t,x:k(I),z:k($),rotation:0,w:y,d:x,h:M,variant:null};this.change((H,E)=>E.furniture.push(A)),this.selectItem("furniture",A.id),this.showPoint(A.x,A.z);return}let n=w=>`${w.name} ${w.area_id&&this.hass?.areas?.[w.area_id]?.name||""} ${w.area_id??""}`.toLowerCase(),i=e.rooms.filter(w=>w.points.length>=3),o=w=>i.find(y=>w.test(n(y))),s=i.find(w=>e.furniture.some(y=>y.type==="parking"&&B([y.x,y.z],w.points))),a=o(/garage|carport/)??s,l=o(/hwr|hauswirt|technik|keller|abstell|utility|basement|boiler|heiz/),c=o(/hall|entr|lobby/),d=(t==="wallbox"?a:t==="meter"?l??c??a:l??a)??this.room??i.sort((w,y)=>Math.abs(Et(y.points))-Math.abs(Et(w.points)))[0],[p,u,h]=Ct(t),[f,_]=d?Tt(d.points):this.toWorld(this._size.w/2,this._size.h/2);if(d){let[w,y]=Tt(d.points),x=null,M=new Set(e.openings.filter(A=>A.room_id===d.id).map(A=>A.edge)),I=d.points.some((A,H)=>!M.has(H));d.points.forEach((A,H)=>{if(I&&M.has(H))return;let E=d.points[(H+1)%d.points.length],D=Math.hypot(E[0]-A[0],E[1]-A[1]);if(x&&D<=x.l)return;let S=(A[0]+E[0])/2,R=(A[1]+E[1])/2,C=-(E[1]-A[1])/D,T=(E[0]-A[0])/D;(w-S)*C+(y-R)*T<0&&([C,T]=[-C,-T]),x={mx:S,mz:R,nx:C,nz:T,l:D}});let $=x;$&&([f,_]=[$.mx+$.nx*(u/2+.25),$.mz+$.nz*(u/2+.25)])}let v={id:q("furniture"),type:t,x:k(f),z:k(_),rotation:0,w:p,d:u,h,variant:null},g=d?Si({...e,furniture:[...e.furniture,v]},v,this._doc.settings.wall_interior):null;g&&Object.assign(v,{x:k(g.x),z:k(g.z),rotation:g.rotation}),this.change((w,y)=>y.furniture.push(v)),this.selectItem("furniture",v.id),this.showPoint(v.x,v.z)}renderEnergyDevices(){let t=this.isAdmin,e=this._doc.floors.flatMap(n=>n.furniture.filter(i=>Fe.includes(i.type)).map(i=>({fl:n,m:i})));return m`<section>
      <h3>⚡ ${this.t("energy_devices")}</h3>
      <p class="fp3d-sub">${this.t("energy_devices_hint")}</p>
      ${e.length?m`<div class="fp3d-room-list">
            ${e.map(({fl:n,m:i})=>m`<div class="fp3d-row">
                <button
                  class="fp3d-dev-name"
                  @click=${()=>{this._floorId=n.id,this._solarId=null,this.selectItem("furniture",i.id),this.showPoint(i.x,i.z)}}
                >
                  <span>${i.name||this.t(`furn_${i.type}`)} · ${n.name}</span>
                </button>
              </div>`)}
          </div>`:b}
      <div class="fp3d-actions">
        ${Fe.map(n=>m`<button
            class="fp3d-btn"
            ?disabled=${!t||!this.floor}
            @click=${()=>{this._solarId=null,this.addEnergyDevice(n)}}
          >
            + ${this.t(`furn_${n}`)}
          </button>`)}
      </div>
      ${kt("energy_pro")?this.renderHubPoint():b}
    </section>`}renderHubPoint(){let t=this.isAdmin,e=this._doc.energy,n=!!e.hub_point,i=n?e.meter:null,o=i?this._doc.floors.find(s=>s.id===i.floor_id)?.name:null;return m`<label class="fp3d-check fp3d-wide" title=${this.t("energy_hub_point_hint")}
        ><input
          type="checkbox"
          .checked=${n}
          ?disabled=${!t}
          @change=${s=>{let a=s.target.checked;this.setEnergy({hub_point:a||void 0}),this._placeHub=a&&!e.meter}}
        />
        ${this.t("energy_hub_point")}</label
      >
      ${n?m`<div class="fp3d-actions">
              <button class="fp3d-btn ${this._placeHub?"fp3d-primary":""}" ?disabled=${!t||!this.floor} @click=${()=>this._placeHub=!this._placeHub}>${this.t("energy_hub_set")}</button>
              ${i?m`<button class="fp3d-btn" @click=${()=>(this._floorId=i.floor_id,this.showPoint(i.x,i.z))}>${this.t("energy_hub")}: ${o??""}</button>`:b}
            </div>
            <p class="fp3d-sub">${this.t(this._placeHub?"energy_hub_tap":"energy_hub_point_hint")}</p>`:b}`}renderRoofSectionForm(t){let e=this.isAdmin,n=h=>this.updateRoofSection(h),i=t.axis==="x"?[this.t("roof_side_top"),this.t("roof_side_bottom")]:[this.t("roof_side_left"),this.t("roof_side_right")],[o,s]=t.flip?[i[1],i[0]]:i,a=t.shape==="flat"||t.shape==="parapet",l=t.shape==="pent",c=h=>h.findIndex(f=>f.id===t.id)+1,d=(h,f,_,v=.05,g=0)=>this.len(h,f,w=>_(Math.max(g,k(w))),v,g),p=(h,f,_)=>this.num(h,f,v=>_(Math.max(0,k(v))),1,0),u=!!this._doc.settings.lock_plan;return m`<button class="fp3d-btn fp3d-back" @click=${()=>this._roofId=null}>‹ ${this.t("roof_sections")}</button>
      <section>
        ${this.renderRoofFloors()}
        <div class="fp3d-h3row">
          <h3>${t.dormer?this.t("roof_dormer"):this.t("roof_section")} ${c(this._doc.settings.roof.sections??[])}</h3>
          ${e?u?m`<button class="fp3d-btn fp3d-fix" aria-pressed="true" title=${this.t("lock_plan_hint")} @click=${()=>this.toggleLockPlan()}>🔒 ${this.t("plan_locked")}</button>`:m`<button class="fp3d-btn fp3d-fix" aria-pressed=${!!t.locked} title=${this.t("fix_hint")} @click=${()=>n({locked:!t.locked})}>
                  ${t.locked?`\u{1F512} ${this.t("unfix")}`:`\u{1F513} ${this.t("fix")}`}
                </button>`:b}
        </div>
        <label class="fp3d-field fp3d-wide"
          >${this.t("roof_shape")}
          <select ?disabled=${!e} @change=${h=>n({shape:h.target.value})}>
            ${kl.map(h=>m`<option value=${h} ?selected=${t.shape===h}>${this.t(`roof_shape_${h}`)}</option>`)}
          </select>
        </label>
        ${a?b:m`<div class="fp3d-seg fp3d-dev-source">
              <button aria-pressed=${t.axis==="x"} ?disabled=${!e} @click=${()=>n({axis:"x"})}>${this.t("roof_axis_x")}</button>
              <button aria-pressed=${t.axis==="z"} ?disabled=${!e} @click=${()=>n({axis:"z"})}>${this.t("roof_axis_z")}</button>
            </div>`}
        ${t.points||t.dormer?b:m`<div class="fp3d-form" title=${this.t("roof_turn_hint")}>
              ${this.num(`${this.t("roof_turn")} (\xB0)`,t.rotation??0,h=>this.turnRoofSection(Math.max(-180,Math.min(180,k(h)))),1)}
              ${e&&!this.roofFixed(t)?m`<div class="fp3d-actions">
                    <button class="fp3d-btn" @click=${()=>this.turnRoofSection(Ou(t.rotation??0,-15))}>↺ 15°</button>
                    <button class="fp3d-btn" @click=${()=>this.turnRoofSection(Ou(t.rotation??0,15))}>↻ 15°</button>
                  </div>`:b}
            </div>`}
        ${t.shape==="gable"||t.shape==="hip"||t.shape==="halfhip"?m`<div class="fp3d-form" title=${this.t("roof_end_hint")}>
              ${[0,1].map(h=>{let f=this.t(t.axis==="x"?h===0?"roof_side_left":"roof_side_right":h===0?"roof_side_top":"roof_side_bottom"),_=(h===0?t.end_u0:t.end_u1)??"";return m`<label class="fp3d-field"
                  >${this.t("roof_end")} ${f}
                  <select
                    ?disabled=${!e}
                    @change=${v=>{let g=v.target.value||null;n(h===0?{end_u0:g}:{end_u1:g})}}
                  >
                    <option value="" ?selected=${_===""}>${this.t("roof_end_auto")}</option>
                    ${Ml.map(v=>m`<option value=${v} ?selected=${_===v}>${this.t(v==="gable"?"roof_end_gable":`roof_shape_${v}`)}</option>`)}
                  </select></label
                >`})}
            </div>`:b}
        <label class="fp3d-check fp3d-wide" title=${this.t("roof_open_hint")}
          ><input type="checkbox" .checked=${!!t.open} ?disabled=${!e} @change=${h=>n({open:h.target.checked})} />
          ${this.t("roof_open")}</label
        >
        <div class="fp3d-form">
          ${a?d(this.t("roof_height"),t.eave_a,h=>n({eave_a:h,eave_b:h})):m`${d(`${this.t("roof_eave")} ${l?"":o}`,t.eave_a,h=>n({eave_a:h}))}
              ${l?b:d(`${this.t("roof_eave")} ${s}`,t.eave_b,h=>n({eave_b:h}))}
              ${p(`${this.t("roof_pitch_short")} ${l?"":o}`,t.pitch_a,h=>n({pitch_a:Math.min(75,h)}))}
              ${l?b:p(`${this.t("roof_pitch_short")} ${s}`,t.pitch_b,h=>n({pitch_b:Math.min(75,h)}))}
              ${t.shape==="mansard"?this.num(this.t("roof_pitch_upper"),Nr(t),h=>n({pitch_upper:Math.min(Vr,Math.max(Uo,k(h)))}),1,Uo):b}`}
          ${d(this.t("roof_base"),t.base,h=>n({base:h}))}
          <label class="fp3d-field" title=${this.t("roof_on_floor_hint")}
            >${this.t("roof_on_floor")}
            <select
              ?disabled=${!e}
              @change=${h=>{let f=this._doc.floors.find(g=>g.id===h.target.value);if(!f)return;let _=k(f.elevation+f.height),v=_-t.base;n({base:_,eave_a:k(t.eave_a+v),eave_b:k(t.eave_b+v)})}}
            >
              ${[...this._doc.floors].filter(h=>h.rooms.length).sort((h,f)=>f.elevation-h.elevation).map(h=>m`<option value=${h.id} ?selected=${Np(this._doc,t)?.id===h.id}>${h.name}</option>`)}
            </select></label
          >
          <p class="fp3d-sub fp3d-wide">${this.t("roof_base_hint")}</p>
          ${d(this.t("roof_overhang"),t.overhang??this._doc.settings.roof.overhang,h=>n({overhang:Math.min(2,h)}),.05,0)}
          ${t.points||t.shape==="parapet"?b:this.renderOverhangSides(t,o,s)}
        </div>
        ${a&&e?m`<div class="fp3d-actions">
              <button class="fp3d-btn" title=${this.t("roof_outline_hint")} @click=${()=>this.takeRoofOutline()}>${this.t("roof_outline")}</button>
              ${t.points?m`<button class="fp3d-btn" @click=${()=>n({points:null})}>${this.t("roof_rect")}</button>`:b}
            </div>
            <p class="fp3d-sub">${this.t(t.points?"roof_points_hint":"roof_outline_hint")}</p>`:b}
        <p class="fp3d-sub">${this.t("roof_ridge_height")}: ${this.m(qo(t),2)} · ${this.t("roof_section_hint")}</p>
        ${e?m`<div class="fp3d-actions">
              ${a?b:m`<button class="fp3d-btn" title=${this.t("roof_swap_hint")} @click=${()=>n({flip:!t.flip})}>⇅ ${this.t("roof_swap")}</button>`}
              ${!a&&!t.dormer&&!t.open?m`<button class="fp3d-btn" title=${this.t("roof_dormer_hint")} @click=${()=>this.addDormer("a")}>+ ${this.t("roof_dormer")} ${o}</button>
                  ${l?b:m`<button class="fp3d-btn" title=${this.t("roof_dormer_hint")} @click=${()=>this.addDormer("b")}>+ ${this.t("roof_dormer")} ${s}</button>`}`:b}
              <button class="fp3d-btn" @click=${()=>this.duplicateRoofSection()}>${this.t("duplicate")}</button>
              <button class="fp3d-btn fp3d-danger" @click=${()=>this.deleteRoofSection()}>${this.t("delete")}</button>
            </div>`:b}
      </section>`}renderOverhangSides(t,e,n){let i=this.isAdmin,o=t.overhang_sides??null,s=Go(this._doc,t,t.overhang??this._doc.settings.roof.overhang),a=i?m`<button class="fp3d-btn" aria-pressed=${!!o} title=${this.t("roof_overhang_sides_hint")} @click=${()=>this.updateRoofSection({overhang_sides:o?null:[s.a,s.b,s.u0,s.u1]})}>
          ${this.t("roof_overhang_sides")}
        </button>`:b;if(!o)return a;let l=t.axis==="x"?[this.t("roof_side_left"),this.t("roof_side_right")]:[this.t("roof_side_top"),this.t("roof_side_bottom")],c=[s.a,s.b,s.u0,s.u1],d=(p,u)=>{let h=[0,1,2,3].map(f=>o[f]??null);h[p]=Math.min(2,Math.max(0,k(u))),this.updateRoofSection({overhang_sides:h})};return m`${a}
      ${[e,n,...l].map((p,u)=>this.len(`${this.t("roof_overhang")} ${p}`,c[u],h=>d(u,h),.05,0))}`}fixItem(t,e,n){if(t)switch(e){case"room":return t.rooms.find(i=>i.id===n);case"opening":return t.openings.find(i=>i.id===n);case"furniture":return t.furniture.find(i=>i.id===n);case"device":return t.placements.find(i=>i.entity_id===n);case"wall":return(t.walls??[]).find(i=>i.id===n);case"outdoor":return t.outdoor.find(i=>i.id===n)}}isFixedItem(t,e){return Ss(this.fixItem(this.floor,t,e),t!=="furniture"&&t!=="device",this._doc.settings)}toggleFixed(t,e){if(!this.isAdmin||t!=="furniture"&&t!=="device")return;let n=!this.isFixedItem(t,e);n||(this._fixedHint=!1),this.change((i,o)=>{let s=this.fixItem(o,t,e);s&&(s.locked=n)})}toggleLockPlan(){this.isAdmin&&(this._doc.settings.lock_plan&&(this._fixedHint=!1),this.change(t=>t.settings.lock_plan=!t.settings.lock_plan))}get selectedFix(){return this._deviceId?{kind:"device",id:this._deviceId}:this._openingId?{kind:"opening",id:this._openingId}:this._furnitureId?{kind:"furniture",id:this._furnitureId}:this._wallId?{kind:"wall",id:this._wallId}:this._outdoorId?{kind:"outdoor",id:this._outdoorId}:this._roomId?{kind:"room",id:this._roomId}:null}confirmFixedDelete(t,e){return!this.isFixedItem(t,e)||confirm(this.t("fixed_delete_confirm"))}onContextMenu(t){t.preventDefault(),!(this.rightPress||performance.now()-this.rightUp<600)&&(this._tool!=="select"&&this._tool!=="furniture"||(this.drag=null,this.openContext(t.target,this.localPoint(t))))}openContext(t,e){if(!this.isAdmin||!this.floor)return;let n=this.toWorld(...e),i=f=>t.closest(`[${f}]`)?.getAttribute(f)??null,o=null,s=i("data-device"),a=i("data-opening"),l=t.closest("[data-vertex], [data-mid]")?null:i("data-furniture"),c=i("data-free-wall"),d=i("data-outdoor")?this.outdoorAt(n)??i("data-outdoor"):null,p=i("data-room")??this.roomAt(n);if(s?o=["device",s]:a?o=["opening",a]:l?o=["furniture",l]:c?o=["wall",c]:d&&!p?o=["outdoor",d]:p&&(o=["room",p]),!o){this._ctx=null;return}let[u,h]=o;this.selectItem(u,h),(u==="opening"||u==="furniture")&&(this._roomId=this._roomId??p),this._ctx={x:e[0],y:e[1],kind:u,id:h}}deleteItem(t,e){if(t==="device"){if(!this.confirmFixedDelete(t,e))return;this.removeDevice(e),this._deviceId=null;return}t==="room"?this.deleteRoom():t==="opening"?this.deleteOpening():t==="furniture"?this.deleteFurniture():t==="wall"?this.deleteFreeWall():this.deleteOutdoor()}renderContext(){let t=this._ctx;if(!t)return b;let e=this.isFixedItem(t.kind,t.id),n=this.renderRoot.querySelector(".fp3d-canvas-wrap"),i=Math.max(4,Math.min(t.x,(n?.clientWidth??800)-190)),o=Math.max(4,Math.min(t.y,(n?.clientHeight??600)-190)),s=a=>()=>{this._ctx=null,a()};return m`<div class="fp3d-ctx" style=${`left:${i}px;top:${o}px`} @pointerdown=${a=>a.stopPropagation()} @contextmenu=${a=>a.preventDefault()}>
      ${t.kind==="furniture"||t.kind==="device"?m`<button title=${this.t("fix_hint")} @click=${s(()=>this.toggleFixed(t.kind,t.id))}>${e?`\u{1F513} ${this.t("unfix")}`:`\u{1F512} ${this.t("fix")}`}</button>`:m`<button title=${this.t("lock_plan_hint")} @click=${s(()=>this.toggleLockPlan())}>${this._doc.settings.lock_plan?`\u{1F513} ${this.t("plan_unlock")}`:`\u{1F512} ${this.t("plan_lock")}`}</button>`}
      ${t.kind==="room"?m`<button @click=${s(()=>this.duplicateRoom())}>⧉ ${this.t("duplicate")}</button>`:b}
      ${t.kind==="furniture"?m`<button @click=${s(()=>this.duplicateFurniture())}>⧉ ${this.t("duplicate")}</button>
            <button ?disabled=${e} @click=${s(()=>this.rotateFurniture(90))}>↻ ${this.t("ctx_rotate")}</button>
            <button ?disabled=${e} @click=${s(()=>this.mirrorFurniture())}>⇋ ${this.t("furn_mirror")}</button>
            <button @click=${s(()=>{let a=this.floor?.furniture.find(l=>l.id===t.id);a&&this.openWallViewFor(a)})}>▦ ${this.t("wall_view")}</button>`:b}
      <button class="fp3d-ctx-danger" @click=${s(()=>this.deleteItem(t.kind,t.id))}>✕ ${this.t("delete")}</button>
    </div>`}fixButton(t,e){if(!this.isAdmin)return b;if(t!=="furniture"&&t!=="device")return this._doc.settings.lock_plan?m`<button class="fp3d-btn fp3d-fix" aria-pressed="true" title=${this.t("lock_plan_hint")} @click=${()=>this.toggleLockPlan()}>
            🔒 ${this.t("plan_locked")}
          </button>`:b;let n=this.isFixedItem(t,e);return m`<button class="fp3d-btn fp3d-fix" aria-pressed=${n} title=${this.t("fix_hint")} @click=${()=>this.toggleFixed(t,e)}>
      ${n?`\u{1F512} ${this.t("unfix")}`:`\u{1F513} ${this.t("fix")}`}
    </button>`}selectItem(t,e){this._notice=null,e&&(this._sideOpen=!0);let n=this._openingId?`opening:${this._openingId}`:this._furnitureId?`furniture:${this._furnitureId}`:this._deviceId?`device:${this._deviceId}`:this._outdoorId?`outdoor:${this._outdoorId}`:this._wallId?`wall:${this._wallId}`:`room:${this._roomId}`;if(e&&`${t}:${e}`!==n&&this.updateComplete.then(()=>this.renderRoot.querySelector(".fp3d-side")?.scrollTo(0,0)),this._outdoorId=t==="outdoor"?e:null,this._wallId=t==="wall"?e:null,this._edgeHi=null,(t==="outdoor"||t==="wall")&&(this._roomId=null),(t!=="room"||e!==this._roomId)&&(this._vertex=null),this._roomId=t==="room"?e:this._roomId,this._openingId=t==="opening"?e:null,this._furnitureId=t==="furniture"?e:null,this._multi=[],this._single=!1,this._deviceId=t==="device"?e:null,t==="device"&&e){let i=this.floor?.placements.find(o=>o.entity_id===e);this._roomId=(i&&this.roomAt([i.x,i.z]))??this._roomId}t==="opening"&&e&&(this._roomId=this.floor?.openings.find(i=>i.id===e)?.room_id??this._roomId)}get opening(){return this._openingId?this.floor?.openings.find(t=>t.id===this._openingId):void 0}get furnitureItem(){return this._furnitureId?this.floor?.furniture.find(t=>t.id===this._furnitureId):void 0}offsetOnEdge(t,e,n,i,o){let s=t.points[e],a=t.points[(e+1)%t.points.length],l=Math.hypot(a[0]-s[0],a[1]-s[1])||1,c=((n[0]-s[0])*(a[0]-s[0])+(n[1]-s[1])*(a[1]-s[1]))/l,d=o?.01:this._doc.settings.grid;return this.clampOffset(t,e,i,Math.round(c/d)*d)}clampOffset(t,e,n,i){let o=t.points[e],s=t.points[(e+1)%t.points.length],a=Math.hypot(s[0]-o[0],s[1]-o[1])||1,l=this.floor,c=this._doc.settings,[d,p]=l?Mc(Ot(l.rooms,{exterior:c.wall_exterior,interior:c.wall_interior},l.walls??[]).walls,t,e):[0,0],u=Math.min(n,a+d+p)/2;return k(Math.min(a,a+p-u,Math.max(0,u-d,i)))}placeOpening(t,e){let n=this.floor;if(!n||!this.isAdmin)return!1;let i=null;for(let _ of n.walls??[]){let v=Ge({room_id:"",edge:0,wall:_.id},n.rooms,n.walls??[]);if(!v)continue;let[g,w]=this.toScreen(_.a),[y,x]=this.toScreen(_.b),M=(y-g)**2+(x-w)**2||1,I=Math.min(1,Math.max(0,((e[0]-g)*(y-g)+(e[1]-w)*(x-w))/M)),$=Math.hypot(e[0]-g-(y-g)*I,e[1]-w-(x-w)*I),A=[(_.a[0]+_.b[0])/2,(_.a[1]+_.b[1])/2],H=n.rooms.find(E=>E.points.length>=3&&B(A,E.points));$<qi*2.2&&(!i||$-1<i.d)&&(i={room:v.room,edge:0,d:$-1,wall:_.id,roomId:H?.id??_.id})}for(let _ of n.rooms)for(let v=0;v<_.points.length;v++){let[g,w]=this.toScreen(_.points[v]),[y,x]=this.toScreen(_.points[(v+1)%_.points.length]),M=(y-g)**2+(x-w)**2||1,I=Math.min(1,Math.max(0,((e[0]-g)*(y-g)+(e[1]-w)*(x-w))/M)),$=Math.hypot(e[0]-g-(y-g)*I,e[1]-w-(x-w)*I),A=$-(_.id===this._roomId?.5:0);$<qi*2.2&&(!i||A<i.d)&&(i={room:_,edge:v,d:A})}if(!i)return!1;let{room:o,edge:s,wall:a}=i,l=o.points[s],c=o.points[(s+1)%o.points.length],d=Math.hypot(c[0]-l[0],c[1]-l[1]),p=ho[t],u=p.type,h=k(Math.min(p.width,Math.max(.3,d-.1))),f={id:q("opening"),room_id:i.roomId??o.id,edge:s,...a?{wall:a}:{},offset:this.offsetOnEdge(o,s,this.toWorld(...e),h,!1),width:h,type:u,sill:p.sill,height:p.height,hinge:"left",leaves:p.leaves,swing:"in",cover:null,contact:null,contact2:null,tilt:null};return this.change((_,v)=>v.openings.push(f)),this.selectItem("opening",f.id),!0}setOpeningPreset(t,e){let n=ho[e];this._openingPreset=e;let i=uo(t)===e,o="style"in n?n.style:null;this.updateOpening({type:n.type,leaves:n.leaves,sill:n.sill,height:n.height,style:o,...i?{}:{width:n.width}})}updateOpening(t){let e=this._openingId;this.change((n,i)=>ve(i.openings.find(o=>o.id===e),t))}deleteOpening(){let t=this._openingId;!t||!this.isAdmin||!this.confirmFixedDelete("opening",t)||(this.change((e,n)=>n.openings=n.openings.filter(i=>i.id!==t)),this._openingId=null)}glowScaleField(t,e){return m`<label class="fp3d-field" title=${this.t("glow_scale_hint")}
      >${this.t("glow_scale")}
      <input
        type="number"
        min="10"
        max="150"
        step="5"
        .value=${String(Math.round((t??1)*100))}
        ?disabled=${!this.isAdmin}
        @change=${n=>{let i=Math.min(150,Math.max(10,Number(n.target.value)||100))/100;e(Math.abs(i-1)<.001?null:i)}}
    /></label>`}typeChoices(t){let e=new Set(Object.values(ro).flat());return(kt("fridge_smart")||kt("household"))&&e.add("fridge_smart"),so.filter(n=>e.has(n)||n===t)}furnitureFor(t){let e=ot(t),n=this.hass?.language??"en",i=[...so.map(a=>({type:a,label:this.t(`furn_${a}`)})),...(this.packs??[]).flatMap(a=>a.items.map(l=>({type:Te(a.id,l.id),label:`${$e(l,n)} \xB7 ${Wt(a,n)}`})))],o=/speaker|sound|subwoofer|receiver|smart_|display|tv|media|turntable|projector|console/,s=a=>e==="light"?Kt(a):e==="climate"?a==="radiator"||a==="ac_unit":t.startsWith("vacuum.")?ye(a):e==="media"?vo(a)||hn(a)&&o.test(a):hn(a)&&!Kt(a);return i.filter(a=>s(a.type)).sort((a,l)=>a.label.localeCompare(l.label))}vehicleToSpot(t){if(!this.isAdmin)return;let[e,n,i]=Ct("parking"),o={id:q("furniture"),type:"parking",x:t.x,z:t.z,rotation:t.rotation,w:Math.max(e,k(t.w+.5)),d:Math.max(n,k(t.d+.4)),h:i,variant:null,vehicle:t.type,...t.name?{name:t.name}:{}};this.change((s,a)=>{a.furniture=a.furniture.filter(l=>l.id!==t.id),a.furniture.push(o)}),this.selectItem("furniture",o.id)}deviceToFurniture(t,e){if(!this.isAdmin)return;let[n,i,o]=Ct(e),s=t.entity_id.startsWith("camera."),a={id:q("furniture"),type:e,x:t.x,z:t.z,rotation:t.rotation??0,w:n,d:i,h:o,variant:null,...s?{entity:"none",look_of:t.entity_id}:{entity:t.entity_id},name:t.name??null,...t.locked?{locked:!0}:{}};this.change((l,c)=>{s?c.furniture=c.furniture.filter(d=>d.look_of!==t.entity_id):c.placements=c.placements.filter(d=>d.entity_id!==t.entity_id),c.furniture.push(a)}),!s&&(this._deviceId=null,this.selectItem("furniture",a.id))}furnitureToCameraLook(t,e){this.isAdmin&&(this.change((n,i)=>Zh(n.floors,i,t.id,e)),this._furnitureId=null,this.selectItem("device",e))}furnitureToDevice(t){let e=t.entity;if(!this.isAdmin||!e||e==="none")return;let n={entity_id:e,x:t.x,z:t.z,y:null,rotation:t.rotation,...t.name?{name:t.name}:{},...e.startsWith("light.")?{pin:!0}:{}};this.change((i,o)=>{o.furniture=o.furniture.filter(s=>s.id!==t.id),o.placements.some(s=>s.entity_id===e)||o.placements.push(n)}),this._furnitureId=null,this.selectItem("device",e)}renderAsFurniture(t){if(!this.isAdmin)return b;let e=this.furnitureFor(t.entity_id);if(!e.length)return b;let n=t.entity_id.startsWith("camera.")?this.floor?.furniture.find(i=>i.look_of===t.entity_id):void 0;return m`<label class="fp3d-field fp3d-wide" title=${this.t("as_furniture_hint")}
      >${this.t("as_furniture")}
      <select
        @change=${i=>{let o=i.target.value;o==="__builtin"?this.change((s,a)=>a.furniture=a.furniture.filter(l=>l.look_of!==t.entity_id)):o&&this.deviceToFurniture(t,o)}}
      >
        <option value="" selected>${n?Ce(this.hass,n.type):this.t("as_furniture_pick")}</option>
        ${n?m`<option value="__builtin">${this.t("camera_look_builtin")}</option>`:b}
        ${e.map(i=>m`<option value=${i.type}>${i.label}</option>`)}
      </select></label
    >`}addFurniture(t,e=!1){let n=this.floor;if(!n||!this.isAdmin)return;let[i,o,s]=Ct(t),a=this._doc.floors.filter(_=>_.elevation>n.elevation).sort((_,v)=>_.elevation-v.elevation)[0],c=Ds.has(t)||!!lt(t)?.hole?k(a?a.elevation-n.elevation:n.height+.25):s,d=this.room,[p,u]=d?Tt(d.points):this.toWorld(this._size.w/2,this._size.h/2),h=0;if(t==="parking"&&d){let _=n.openings.find(y=>y.room_id===d.id&&y.type==="garage"),v=_?d.points[_.edge]:null,g=_?d.points[(_.edge+1)%d.points.length]:null,w=zt(d.points);h=(v&&g?Math.abs(g[1]-v[1])>Math.abs(g[0]-v[0]):w.x1-w.x0>w.z1-w.z0)?90:0}let f={id:q("furniture"),type:t,x:k(p),z:k(u),rotation:h,w:i,d:o,h:c,variant:null,...e?{mirror:!0}:{}};this.change((_,v)=>v.furniture.push(f)),this.selectItem("furniture",f.id),this.showPoint(f.x,f.z)}snapToWall(t){return this.floor?Si(this.floor,t,this._doc.settings.wall_interior):null}updateFurniture(t){let e=this._furnitureId;!e||!this.floor?.furniture.some(n=>n.id===e)||this.change((n,i)=>{let o=i.furniture.find(s=>s.id===e);o&&Object.assign(o,t)})}mirrorFurniture(){let t=this.furnitureItem;!t||!this.isAdmin||this.updateFurniture({mirror:!t.mirror})}rotateFurniture(t){let e=this.furnitureItem;if(!e||!this.isAdmin)return;if(this.selection().length>1)return this.rotateSelection(t);this.updateFurniture({rotation:((e.rotation+t)%360+360)%360})}deleteFurniture(){let t=this._furnitureId;if(!t||!this.isAdmin)return;let e=this.selection();if(e.length>1){let n=e.some(o=>this.isFixedItem("furniture",o));if(!confirm(this.t(n?"block_delete_fixed":"block_delete",{n:e.length})))return;let i=new Set(e);this.change((o,s)=>s.furniture=s.furniture.filter(a=>!i.has(a.id))),this.selectItem("room",this._roomId);return}this.confirmFixedDelete("furniture",t)&&(this.change((n,i)=>i.furniture=i.furniture.filter(o=>o.id!==t)),this._furnitureId=null)}duplicateFurniture(){let t=this.furnitureItem;if(!t||!this.isAdmin)return;let e=this.selection();if(e.length>1){let i=this.floor.furniture.filter(a=>e.includes(a.id)),o=new Map,s=i.map(a=>({...structuredClone(a),id:q("furniture"),x:k(a.x+.3),z:k(a.z+.3),group:a.group?o.get(a.group)??o.set(a.group,q("block")).get(a.group):null,locked:null}));this.change((a,l)=>l.furniture.push(...s)),this.setMulti(s.map(a=>a.id));return}let n={...structuredClone(t),id:q("furniture"),x:k(t.x+.3),z:k(t.z+.3),group:this._single?t.group:null};this.change((i,o)=>o.furniture.push(n)),this.selectItem("furniture",n.id)}selection(){if(this._multi.length)return this._multi;let t=this.furnitureItem;return t?t.group&&!this._single?(this.floor?.furniture??[]).filter(e=>e.group===t.group).map(e=>e.id):[t.id]:[]}withGroups(t){let e=new Set((this.floor?.furniture??[]).filter(n=>t.includes(n.id)&&n.group).map(n=>n.group));return[...new Set([...t,...(this.floor?.furniture??[]).filter(n=>n.group&&e.has(n.group)).map(n=>n.id)])]}setMulti(t){if(!t.length)return this.selectItem("room",this._roomId);this.selectItem("furniture",t[0]);let e=this.selection();t.length>1&&!(t.length===e.length&&t.every(n=>e.includes(n)))&&(this._multi=t)}toggleMulti(t){let e=this._furnitureId?this.selection():[],n=this.withGroups([t]),i=e.includes(t)?e.filter(o=>!n.includes(o)):[...new Set([...e,...n])];this.setMulti(i)}selectionCentre(t){let e=(this.floor?.furniture??[]).filter(o=>t.includes(o.id)),n=e.map(o=>o.x),i=e.map(o=>o.z);return[(Math.min(...n)+Math.max(...n))/2,(Math.min(...i)+Math.max(...i))/2]}rotateSelection(t){let e=this.selection();if(e.some(c=>this.isFixedItem("furniture",c))){this._fixedHint=!0;return}let[n,i]=this.selectionCentre(e),o=t*Math.PI/180,s=Math.round(Math.cos(o)*1e6)/1e6,a=Math.round(Math.sin(o)*1e6)/1e6,l=new Set(e);this.change((c,d)=>{for(let p of d.furniture){if(!l.has(p.id))continue;let u=p.x-n,h=p.z-i;Object.assign(p,{x:k(n+u*s-h*a),z:k(i+u*a+h*s),rotation:((p.rotation+t)%360+360)%360})}})}groupSelection(){let t=new Set(this.selection());if(t.size<2)return;let e=q("block");this.change((n,i)=>{for(let o of i.furniture)t.has(o.id)&&(o.group=e)}),this._multi=[],this._single=!1}ungroupSelection(){let t=this.selection(),e=new Set(t);this.change((n,i)=>{for(let o of i.furniture)e.has(o.id)&&(o.group=null)}),t.length>1&&(this._multi=t)}lockSelection(t){let e=new Set(this.selection());this.change((n,i)=>{for(let o of i.furniture)e.has(o.id)&&(o.locked=t||null)})}placeDevices(t,e){let n=e??this.room;if(!n||!t.length||!this.isAdmin)return;let i=new Set(t);this.change((o,s)=>{for(let l of o.floors)l.placements=l.placements.filter(c=>!i.has(c.entity_id)),l.furniture=l.furniture.filter(c=>!(Kt(c.type)&&c.entity&&i.has(c.entity)));let a=[...s.placements.map(l=>[l.x,l.z]),...s.furniture.filter(l=>Kt(l.type)).map(l=>[l.x,l.z])];for(let l of hd(n,t,a)){if(!l.entity_id.startsWith("light.")||n.outdoor){s.placements.push(l);continue}let[c,d,p]=xe.lamp_ceiling;s.furniture.push({id:q("furniture"),type:"lamp_ceiling",x:l.x,z:l.z,rotation:0,w:c,d,h:p,variant:null,entity:l.entity_id,power:null})}})}get device(){return this._deviceId?this.floor?.placements.find(t=>t.entity_id===this._deviceId):void 0}updateDevice(t){let e=this._deviceId;this.change((n,i)=>ve(i.placements.find(o=>o.entity_id===e),t))}centreDevice(){let t=this.device,e=t?this.roomAt([t.x,t.z]):null,n=this.floor?.rooms.find(s=>s.id===e);if(!t||!n)return;let[i,o]=Tt(n.points);this.updateDevice({x:k(i),z:k(o)})}spreadCeilingLights(t){let e=this.floor;if(!e)return;let n=e.placements.filter(p=>ot(p.entity_id)==="light"&&(p.mount??"ceiling")==="ceiling"&&B([p.x,p.z],t.points));if(n.length<2)return;let i=zt(t.points),o=i.x1-i.x0,s=i.z1-i.z0,a=Math.max(1,Math.round(Math.sqrt(n.length*o/Math.max(.1,s)))),l=Math.ceil(n.length/a),c=n.map((p,u)=>{let h=Math.floor(u/a),f=h===l-1?n.length-a*(l-1):a,_=u-h*a;return[k(i.x0+o/f*(_+.5)),k(i.z0+s/l*(h+.5))]}),d=n.map(p=>p.entity_id);this.change((p,u)=>{d.forEach((h,f)=>ve(u.placements.find(_=>_.entity_id===h),{x:c[f][0],z:c[f][1]}))})}straightenFloor(){let t=this.floor;if(!t||!this.isAdmin)return;let{rooms:e,fixed:n}=zc(t.rooms);if(!n){this._notice=this.t("straighten_none");return}this.change((i,o)=>o.rooms=e),this._notice=this.t("straighten_done",{n})}closeFloorGaps(){let t=this.floor;if(!t||!this.isAdmin)return;let{rooms:e,gaps:n}=Tc(t.rooms);if(!n.length){this._notice=this.t("gaps_none");return}let i=Fc(n);this.change((o,s)=>{s.rooms=e,i&&(o.settings.wall_interior=i)}),this._notice=i?this.t("gaps_closed_wall",{n:n.length,t:Jt(this.hass,i,2)}):this.t("gaps_closed",{n:n.length})}removeDevice(t){this.change(e=>{for(let n of e.floors)n.placements=n.placements.filter(i=>i.entity_id!==t),n.furniture=n.furniture.filter(i=>!(Kt(i.type)&&i.entity===t))})}deleteVertex(t){let e=this.room;if(!e||e.points.length<=3)return;let n=e.points.length,i=(t-1+n)%n;this.change((o,s)=>{let a=s.rooms.find(l=>l.id===e.id);a.points.splice(t,1),a.wall_heights&&a.wall_heights.splice(t,1),a.wall_thickness&&a.wall_thickness.splice(t,1),a.wall_slopes&&(a.wall_slopes.splice(t,1),a.wall_slopes[(t-1+a.points.length)%a.points.length]=null,a.wall_slopes.every(l=>!l)&&(a.wall_slopes=void 0)),s.openings=s.openings.filter(l=>l.room_id!==e.id||l.wall||l.edge!==t&&l.edge!==i).map(l=>l.room_id===e.id&&!l.wall&&l.edge>t?{...l,edge:l.edge-1}:l)}),this._vertex=null}shiftFloor(t,e){if(!this.isAdmin||!t&&!e)return;let n=o=>[k(o[0]+t),k(o[1]+e)],i=o=>{for(let s of o.rooms)s.points=s.points.map(n);for(let s of o.furniture)s.x=k(s.x+t),s.z=k(s.z+e);for(let s of o.placements)s.x=k(s.x+t),s.z=k(s.z+e);for(let s of o.outdoor)s.points=s.points.map(n);for(let s of o.walls??[])s.a=n(s.a),s.b=n(s.b);o.background&&(o.background.x=k(o.background.x+t),o.background.z=k(o.background.z+e))};this._shiftAll?this.change(o=>{for(let s of o.floors)i(s);this.moveHouseExtras(o,n)}):this.change((o,s)=>i(s)),this._shiftX=0,this._shiftZ=0}moveHouseExtras(t,e,n=0){for(let o of t.settings.roof.sections??[]){if(n&&!(o.points&&o.points.length>=3)){let a=o.pivot??[(o.x0+o.x1)/2,(o.z0+o.z1)/2],[l,c]=e(a),[d,p]=[l-a[0],c-a[1]];[o.x0,o.x1,o.z0,o.z1]=[k(o.x0+d),k(o.x1+d),k(o.z0+p),k(o.z1+p)],o.pivot&&(o.pivot=[l,c]),o.rotation=((o.rotation??0)+n)%360||null;continue}let s=[e([o.x0,o.z0]),e([o.x1,o.z0]),e([o.x1,o.z1]),e([o.x0,o.z1])];o.x0=Math.min(...s.map(a=>a[0])),o.x1=Math.max(...s.map(a=>a[0])),o.z0=Math.min(...s.map(a=>a[1])),o.z1=Math.max(...s.map(a=>a[1])),o.points&&(o.points=o.points.map(e)),o.pivot&&(o.pivot=e(o.pivot))}for(let o of t.settings.roof.cables??[])o.points=o.points.map(e);t.energy.meter&&([t.energy.meter.x,t.energy.meter.z]=e([t.energy.meter.x,t.energy.meter.z]));let i=t.settings.roof.hologram;i&&i.place==="free"&&i.x!=null&&i.z!=null&&([i.x,i.z]=e([i.x,i.z]))}async turnFloor(){if(!this.floor||!this.isAdmin)return;let t=(this._shiftAll?this._doc.floors:[this.floor]).map(d=>d.background?.image_id).filter(d=>!!d&&!this._images[d]);t.length&&await Promise.all(t.map(d=>this.loadImage(d)));let e=this.floor;if(!e)return;let n=(this._shiftAll?this._doc.floors:[e]).flatMap(d=>d.rooms.flatMap(p=>p.points));if(!n.length)return;let i=n.map(d=>d[0]),o=n.map(d=>d[1]),s=(Math.min(...i)+Math.max(...i))/2,a=(Math.min(...o)+Math.max(...o))/2,l=d=>[k(s-(d[1]-a)),k(a+(d[0]-s))],c=d=>{for(let p of d.rooms)p.points=p.points.map(l);for(let p of d.furniture)[p.x,p.z]=l([p.x,p.z]),p.rotation=(p.rotation+90)%360;for(let p of d.placements)[p.x,p.z]=l([p.x,p.z]),p.rotation=((p.rotation??0)+90)%360;for(let p of d.outdoor)p.points=p.points.map(l);for(let p of d.walls??[])p.a=l(p.a),p.b=l(p.b);d.background&&(d.background=Uc(d.background,this._images[d.background.image_id]?.aspect??1,l))};this._shiftAll?this.change(d=>{for(let p of d.floors)c(p);this.moveHouseExtras(d,l,90)}):this.change((d,p)=>c(p))}updateFloor(t){this.change((e,n)=>Object.assign(n,t))}updateRoom(t){let e=this._roomId;this.change((n,i)=>ve(i.rooms.find(o=>o.id===e),t))}setArea(t){let e=this.room;if(!e)return;let n=t?this.hass?.areas?.[t]:void 0,i=!e.name||/^(Raum|Room) \d+$/.test(e.name)||Object.values(this.hass?.areas??{}).some(o=>o.name===e.name);this.updateRoom({area_id:t||null,...n&&i?{name:n.name}:{}})}setRect(t,e){let n=this.room;if(!n||!Number.isFinite(e))return;let i=zt(n.points),{x0:o,z0:s,x1:a,z1:l}=i;t==="x"&&([o,a]=[e,e+(a-o)]),t==="z"&&([s,l]=[e,e+(l-s)]),t==="w"&&e>.05&&(a=o+e),t==="d"&&e>.05&&(l=s+e),this.updateRoom({points:[[k(o),k(s)],[k(a),k(s)],[k(a),k(l)],[k(o),k(l)]]})}setPoint(t,e,n){let i=this.room;if(!i||!Number.isFinite(n))return;let o=i.points.map(s=>[...s]);o[t][e]=k(n),this.updateRoom({points:o})}async loadImage(t){this.loadingImages.add(t);try{let e=await Ho(this.hass,t),n=new Image;n.src=e,await n.decode(),this._images={...this._images,[t]:{url:e,aspect:n.naturalHeight/n.naturalWidth}}}catch{}}async uploadBackground(t){let e=t.target,n=e.files?.[0];if(e.value="",!n)return;let i=await createImageBitmap(n),o=Math.min(1,2048/Math.max(i.width,i.height)),s=document.createElement("canvas");s.width=Math.round(i.width*o),s.height=Math.round(i.height*o),s.getContext("2d").drawImage(i,0,0,s.width,s.height);let a=s.toDataURL("image/jpeg",.85),l=q("img");await yi(this.hass,l,a),this._images={...this._images,[l]:{url:a,aspect:s.height/s.width}};let c=this.floor?.rooms.length?zt(this.floor.rooms.flatMap(d=>d.points)):null;this.updateFloor({background:{image_id:l,x:c?c.x0:0,z:c?c.z0:0,width:c?Math.max(4,k(c.x1-c.x0)):12,opacity:.5}})}selectFloor(t){this._floorId=t,this._roomId=null,this._vertex=null,this._draft=[],this.fit()}renderFloorMenu(){let t=this._doc.floors,e=this.floor,n=this.isAdmin,i=this._toolMenu==="floor",o=()=>(this._toolMenu=null,this._floorMenu=!1);return m`<div class="fp3d-seg fp3d-seg-menu">
      <div class="fp3d-menu-wrap">
        <button aria-haspopup="menu" aria-expanded=${i} @click=${()=>(this._toolMenu=i?null:"floor",this._floorMenu=!1,this._viewMenu=!1)}>
          <span class="fp3d-menu-label">${this.t("floor_label")}</span> ${e?.name??this.t("floors")} <span class="fp3d-caret">▾</span>
        </button>
        ${i?m`<div class="fp3d-menu-veil" @click=${o}></div>
              <div class="fp3d-menu" role="menu">
                ${[...t].reverse().map(s=>m`<button role="menuitem" class="fp3d-menu-item ${s.id===this._floorId?"fp3d-menu-on":""}" @click=${()=>(o(),this.selectFloor(s.id))}>
                    ${s.name}<span class="fp3d-menu-more">${s.id===this._floorId?"\u2713":""}</span>
                  </button>`)}
                ${n?m`<div class="fp3d-menu-sep"></div>
                      <button
                        role="menuitem"
                        class="fp3d-menu-item"
                        aria-expanded=${this.freeHaFloors.length?this._floorMenu:b}
                        @click=${()=>this.freeHaFloors.length?this._floorMenu=!this._floorMenu:(o(),this.addFloor())}
                      >
                        ${this.t("add_floor")}${this.freeHaFloors.length?m`<span class="fp3d-menu-more">${this._floorMenu?"\u25BE":"\u25B8"}</span>`:b}
                      </button>
                      ${this._floorMenu?m`<div class="fp3d-menu-sub">
                            ${this.freeHaFloors.map(s=>m`<button class="fp3d-chip" @click=${()=>(o(),this.addFloor(s))}>${s.name}</button>`)}
                            <button class="fp3d-chip" @click=${()=>(o(),this.addFloor())}>${this.t("floor_empty")}</button>
                          </div>`:b}
                      ${e?m`<button
                            role="menuitem"
                            class="fp3d-menu-item"
                            @click=${()=>{o(),this.setTool("select"),this.selectItem("room",null),this._sideOpen=!0}}
                          >
                            ${this.t("floor_settings")}
                          </button>`:b}`:b}
              </div>`:b}
      </div>
    </div>`}setTool(t){let e=this.floor;if(this._tool=t,this._draft=[],this._cursor=null,this._pipeMode=!1,this._pipeDraft=null,t==="pool"&&this.outdoorArea?.type!=="pool"){let n=e?.outdoor.find(i=>i.type==="pool");n&&this.selectItem("outdoor",n.id)}this.setSideFolded(!1)}renderToolBar(t){let e=this.isAdmin,n=!t||!e,i=Es.filter(h=>h!=="pool"),o={tool:"rect",label:this.t("tool_room"),choices:()=>[{label:this.t("tool_rect"),on:this._tool==="rect",pick:()=>this.setTool("rect")},{label:this.t("tool_polygon"),on:this._tool==="polygon",pick:()=>this.setTool("polygon")},{label:this.t("tool_measure"),on:this._tool==="measure",pick:()=>this.setTool("measure")}]},s={tool:"outdoor",label:this.t("tool_outdoor"),choices:()=>[...i.map(h=>({label:this.t(`out_${h}`),on:this._tool==="outdoor"&&(this._outdoorType??"lawn")===h,pick:()=>{this.setTool("outdoor"),this._outdoorType=h}})),{label:this.t("outdoor_shape_rect"),on:this._tool==="outdoor"&&!this._outdoorFree,pick:()=>(this.setTool("outdoor"),this._outdoorFree=!1)},{label:this.t("outdoor_shape_free"),on:this._tool==="outdoor"&&this._outdoorFree,pick:()=>(this.setTool("outdoor"),this._outdoorFree=!0)}]},a={tool:"pool",label:this.t("tool_pool"),choices:()=>[...["rect","round","oval","free"].map(h=>({label:this.t(`pool_shape_${h}`),on:this._tool==="pool"&&!this._pipeMode&&(this._poolShape??"rect")===h,pick:()=>{this.setTool("pool"),this._poolShape=h,this._outdoorFree=h==="free"}})),...this.pipeRules?[{label:this.t("pool_pipe_draw"),on:this._tool==="pool"&&!!this._pipeMode,pick:()=>(this.setTool("pool"),this._pipeMode=!0)}]:[]]},l=[{id:"build",label:this.t("tool_group_build"),entries:[o,{tool:"wall",label:this.t("tool_wall")},{tool:"opening",label:this.t("tool_opening")},{tool:"hole",label:this.t("tool_hole")},{tool:"roof",label:this.t("tool_roof")}]},{id:"outside",label:this.t("tool_group_outside"),entries:[s,a]}],c=h=>h.tool===this._tool||h===o&&(this._tool==="polygon"||this._tool==="measure"),d=h=>h===a?this._pipeMode?this.t("pool_pipe_draw"):this.t(`pool_shape_${this._poolShape??"rect"}`):h===s?this.t(`out_${this._outdoorType??"lawn"}`):h===o?this.t(`tool_${this._tool}`):"",p=()=>(this._toolMenu=null,this._toolOpen=null),u=(h,f)=>m`<button aria-pressed=${this._tool===h} ?disabled=${n} @click=${()=>(p(),this.setTool(h))}>${f}</button>`;return m`<div class="fp3d-seg fp3d-seg-menu" role="group">
        <button aria-pressed=${this._tool==="select"} ?disabled=${!t} @click=${()=>(p(),this.setTool("select"))}>${this.t("tool_select")}</button>
        ${l.map(h=>{let f=h.entries.find(c),_=this._toolMenu===h.id,v=f?`${f.label}${d(f)?`: ${d(f)}`:""}`:h.label;return m`<div class="fp3d-menu-wrap">
            <button aria-pressed=${!!f} aria-haspopup="menu" aria-expanded=${_} ?disabled=${n} @click=${()=>(this._toolMenu=_?null:h.id,this._toolOpen=null,this._viewMenu=!1)}>
              ${v} <span class="fp3d-caret">▾</span>
            </button>
            ${_?m`<div class="fp3d-menu-veil" @click=${p}></div>
                  <div class="fp3d-menu" role="menu">
                    ${h.entries.map(g=>{let w=g.choices?.()??[],y=this._toolOpen===g.tool;return m`<button
                          role="menuitem"
                          class="fp3d-menu-item ${c(g)?"fp3d-menu-on":""}"
                          aria-expanded=${w.length?y:b}
                          @click=${()=>{w.length?this._toolOpen=y?null:g.tool:(this.setTool(g.tool),p())}}
                        >
                          ${g.label}${w.length?m`<span class="fp3d-menu-more">${y?"\u25BE":"\u25B8"}</span>`:b}
                        </button>
                        ${y?m`<div class="fp3d-menu-sub">
                              ${w.map(x=>m`<button
                                    class="fp3d-chip ${x.on?"fp3d-menu-on":""}"
                                    @click=${()=>{x.pick(),this._draft=[],p()}}
                                  >
                                    ${x.label}
                                  </button>`)}
                            </div>`:b}`})}
                  </div>`:b}
          </div>`})}
        ${u("furniture",this.t("tool_furniture"))} ${u("energy",this.t("tool_energy"))}
      </div>
      <div class="fp3d-seg fp3d-seg-menu">
        <button class="fp3d-undo" ?disabled=${!this._canUndo} @click=${()=>this.undo()} title=${`${this.t("undo")} (Ctrl+Z)`} aria-label=${this.t("undo")}>↶</button>
        <button class="fp3d-undo" ?disabled=${!this._canRedo} @click=${()=>this.redo()} title=${`${this.t("redo")} (Ctrl+Y)`} aria-label=${this.t("redo")}>↷</button>
      </div>
      <div class="fp3d-seg fp3d-seg-menu">
        <button aria-pressed=${this._split} title=${this.t("split_3d_hint")} @click=${()=>(p(),this.toggleSplit())}>${this.t("split_3d")}</button>
        <button aria-pressed=${this._wallPick} title=${this.t("wall_view_open")} @click=${h=>(p(),this.toggleWallPick(h.currentTarget))}>${this.t("wall_view")}</button>
        <button title=${this.t("fit_hint")} @click=${()=>(p(),this.fit())}>${this.t("fit")}</button>
      </div>
      ${this.renderSettingsMenu(p)}`}renderSettingsMenu(t){let e=()=>{t();let n=this.settingsGroups().flatMap(o=>o.topics),i=n.find(o=>o.key===this.settingsLast&&o.key!=="locate")??n.find(o=>o.key!=="locate");i&&this.pickTopic(i.key)};return m`<div class="fp3d-seg fp3d-seg-menu fp3d-seg-settings">
      <button aria-pressed=${!!this._settingsDialog} title=${this.t("settings")} @click=${e}>⚙ <span class="fp3d-settings-word">${this.t("settings")}</span></button>
    </div>`}settingsLast=null;settingsGroups(){let t=this.isAdmin,e=(i,o,s=!0)=>({key:i,label:o,needsAdmin:s});return[{label:this.t("settings_group_house"),topics:[e("plans",this.t("plans_title")),e("house",this.t("settings_house")),e("terrain",this.t("terrain")),e("surroundings",this.t("surround")),e("backdrop",this.t("backdrop"))]},{label:this.t("settings_group_look"),topics:[e("styles",this.t("styles_title")),e("weather",this.t("settings_weather")),e("favorites",this.t("favorites"))]},{label:this.t("settings_group_screens"),topics:[e("cards",this.t("card_templates")),e("director",this.t("card_director"))]},{label:this.t("settings_group_extensions"),topics:[e("modules",this.t("settings_modules")),...this.modulePages().map(i=>e(`page:${i.id}`,i.title)),e("fun",this.t("fun_title")),e("voice",this.t("voice"),!1),e("locate",this.t("locate"))]},{label:this.t("settings_group_system"),topics:[e("backup",this.t("backup")),e("diagnostics",this.t("diag_menu"))]}].map(i=>({label:i.label,topics:i.topics.filter(o=>t||!o.needsAdmin)})).filter(i=>i.topics.length)}pickTopic(t){if(t==="locate"){if((this.locatePlan??ut)!==(this.planId??ut)){alert(this.t("plan_locate_other",{name:Re(this.hass,this.plans??[],this.locatePlan??ut)}));return}this.hass&&tp().then(e=>e.openLocateSetup(this.hass,this._doc,()=>this.hass,n=>this.setSettings({person_look:n==="figure"?null:n})));return}this._settingsDialog=t,this._settingsNav=!1,this.settingsLast=t,t==="diagnostics"&&this.loadDiagnostics(),t==="voice"&&this.hass&&va(this.hass,this.packs??[]).then(()=>this.requestUpdate())}openSettings(t,e=null){this._settingsDialog=t,this.openTemplate=e}openTemplate=null;renderSettingsDialog(){let t=this._settingsDialog;if(!t)return b;let e=()=>this._settingsDialog=null,n={plans:this.t("plans_title"),house:this.t("settings_house"),weather:this.t("settings_weather"),director:this.t("card_director"),voice:this.t("voice"),locate:this.t("locate"),favorites:this.t("favorites"),styles:this.t("styles_title"),backdrop:this.t("backdrop"),terrain:this.t("terrain"),surroundings:this.t("surround"),backup:this.t("backup"),modules:this.t("settings_modules"),fun:this.t("fun_title"),cards:this.t("card_templates"),diagnostics:this.t("diag_title")},i=t==="plans"?m`<fp3d-plan-manager
            .hass=${this.hass}
            .plans=${this.plans??[]}
            .trash=${this.trash??[]}
            .current=${this.planId??ut}
            .locatePlan=${this.locatePlan??ut}
            @plan-pick=${()=>e()}
          ></fp3d-plan-manager>`:t==="house"?this.renderHouseSettings():t==="weather"?this.renderWeatherSettings():t==="director"?this.renderDirector():t==="voice"?this.renderVoice():t==="favorites"?this.renderFavorites():t==="styles"?this.renderStyleSettings():t==="backdrop"?this.renderBackdrop():t==="surroundings"?this.renderSurroundings():t==="terrain"?this.renderTerrain():t==="backup"?this.renderBackup():t==="diagnostics"?this.renderDiagnostics(!0):t==="fun"?m`<fp3d-fun-packs .hass=${this.hass} .building=${this._doc} .packs=${this.packs} ?admin=${this.isAdmin} .edit=${l=>this.change(c=>l(c))}></fp3d-fun-packs>`:t==="cards"?m`<fp3d-card-templates .hass=${this.hass} .building=${this._doc} .plan=${this.planId??null} .initial=${this.openTemplate} ?admin=${this.isAdmin} .edit=${l=>this.change(c=>l(c))}></fp3d-card-templates>`:t.startsWith("page:")?this.renderModulePage(t.slice(5)):this.renderModuleSettings(),o=this.settingsGroups(),s=t==="cards"||t.startsWith("page:"),a=s&&!this._settingsNav;return m`<div class="fp3d-dialog-veil" @click=${l=>ws(l)&&e()}>
      <div class="fp3d-dialog fp3d-set ${s?"fp3d-set-slim":""} ${a?"fp3d-set-folded":""}" role="dialog" aria-label=${this.t("settings")} tabindex="-1" @keydown=${l=>l.key==="Escape"&&e()}>
        <div class="fp3d-dialog-head fp3d-set-head">
          <h3>${this.t("settings")}</h3>
          ${s?m`<button class="fp3d-btn fp3d-set-fold" aria-expanded=${!a} @click=${()=>this._settingsNav=a}>${a?"\u25B8":"\u25C2"} ${this.t("settings_topics")}</button>`:b}
          <button class="fp3d-btn" aria-label=${this.t("close")} @click=${e}>✕</button>
        </div>
        <div class="fp3d-set-layout">
          <nav class="fp3d-set-nav" aria-label=${this.t("settings")}>
            ${o.map(l=>m`<div class="fp3d-set-group">
                <h4>${l.label}</h4>
                ${l.topics.map(c=>m`<button class="fp3d-set-item" aria-current=${c.key===t} @click=${()=>this.pickTopic(c.key)}>${c.label}</button>`)}
              </div>`)}
          </nav>
          <select class="fp3d-set-pick" aria-label=${this.t("settings")} @change=${l=>this.pickTopic(l.target.value)}>
            ${o.map(l=>m`<optgroup label=${l.label}>${l.topics.map(c=>m`<option value=${c.key} ?selected=${c.key===t}>${c.label}</option>`)}</optgroup>`)}
          </select>
          <div class="fp3d-set-main ${s?"fp3d-set-wide":""}">
            <h3 class="fp3d-set-title">${t.startsWith("page:")?this.modulePages().find(l=>`page:${l.id}`===t)?.title??"":n[t]}</h3>
            <div class="fp3d-dialog-body">${i}</div>
          </div>
        </div>
      </div>
    </div>`}renderModuleSettings(){let t=(this.packs??[]).filter(e=>e.module||e.features?.length);return m`<div class="fp3d-form">
      ${t.length?t.map(e=>m`<div class="fp3d-wide">
              <b>${Wt(e,this.hass?.language??"de")}</b>
              <p class="fp3d-sub">${e.module?this.t("pack_module",{publisher:e.publisher}):this.t((e.features??[]).every(n=>n.startsWith("fun_"))?"pack_fun_module":"pack_pro_module",{publisher:e.publisher})}${e.release&&e.release>1?` \xB7 v${e.release}`:""}</p>
              ${e.module&&Wi(e)?m`<p class="fp3d-sub">${this.t(e.module.approved===!0?"module_update_waits":"module_waits",{from:e.release??1,to:e.pending?.release??1})} ${this.t("module_waits_where")}</p>`:e.module?(()=>{let n=this.hass?Rh(e.id,this.editorHost()):[];return n.length?m`<div class="fp3d-form">${this.renderFields(n,!1)}</div>`:m`<p class="fp3d-sub">${this.t("module_no_settings")}</p>`})():b}
            </div>`):m`<p class="fp3d-sub fp3d-wide">${this.t("modules_none")}</p>`}
      <label class="fp3d-btn fp3d-primary fp3d-wide">
        ${this.t("module_import")}
        <input type="file" accept=".fp3dpack,.json,application/json" multiple hidden @change=${e=>{this.importModuleFile(e)}} />
      </label>
      ${this._moduleMsg?m`<p class="fp3d-sub fp3d-wide ${this._moduleMsg.ok?"":"fp3d-pack-error"}">${this._moduleMsg.text}</p>`:b}
      <p class="fp3d-sub fp3d-wide">${this.t("module_import_hint")}</p>
    </div>`}async importModuleFile(t){let e=t.target,n=[...e.files??[]];if(e.value="",!n.length||!this.hass)return;let i=[],o=[];for(let s of n)try{let a=await $i(this.hass,await s.text()),l=this.t("module_imported",{name:a.name,publisher:a.publisher});i.push(a.approval?`${l} ${this.t("module_imported_waits")}`:l)}catch(a){let{code:l,message:c}=a??{},d=`pack_error_${l}`,p=this.t(d,{detail:c??String(a)});o.push(`${s.name}: ${p===d?this.t("pack_error_other",{detail:c??String(a)}):p}`)}i.length&&this.dispatchEvent(new CustomEvent("packs-changed",{bubbles:!0,composed:!0})),this._moduleMsg={ok:o.length===0,text:[...i,...o].join(" \xB7 ")}}renderOverlap(t,e){let n=l=>t?.rooms.find(c=>c.id===l)?.name||"?",i=e.filter(l=>l.startsWith("overlap:")).map(l=>l.split(":").slice(1,3)),o=i.slice(0,2).map(([l,c])=>`${n(l)} / ${n(c)}`),s=i.length-o.length,a=i[0]?.[0];return m`<button
      class="fp3d-warn fp3d-warn-btn"
      title=${i.map(([l,c])=>`${n(l)} / ${n(c)}`).join(", ")}
      @click=${()=>{a&&t?.rooms.some(l=>l.id===a)&&(this._roomId=a)}}
    >
      ${this.t("overlap_warning")}${o.length?` ${o.join(", ")}${s>0?` +${s}`:""}`:""}
    </button>`}render(){let t=this.floor,e=t?Ot(t.rooms,{exterior:this._doc.settings.wall_exterior,interior:this._doc.settings.wall_interior},t.walls??[]):null;return m`
      ${this.renderPreview()} ${this.renderWallView()} ${this.renderPartCard()} ${this.renderDiagnosticsView()} ${this.renderSettingsDialog()}
      <div class="fp3d-editor ${this.narrow?"fp3d-narrow":""}" style=${`--fp3d-side-w:${this._sideWidth}px`}>
        <div class="fp3d-main">
          <div class="fp3d-toolbar">
            ${this._wallPick?m`<div class="fp3d-pick-tip" style=${`left:${this.wallPickTip[0]}px;top:${this.wallPickTip[1]}px`} @click=${()=>this._wallPick=!1}>${this.t("hint_wall_pick")}</div>`:b}
            ${this.renderFloorMenu()} ${this.renderToolBar(t)}
            ${e?.warnings.length?this.renderOverlap(t,e.warnings):b}
          </div>
          <div class="fp3d-stage-pair ${this._split?"fp3d-split":""}" style=${this._split&&!this.narrow?`--fp3d-split:${Math.round(this._splitRatio*100)}%`:""}>
          <div class="fp3d-canvas-wrap">
            ${this._phoneHint?m`<div class="fp3d-phone-hint">
                  <span>${this.t("phone_hint")}</span>
                  <button
                    class="fp3d-btn"
                    aria-label=${this.t("close")}
                    @click=${()=>{this._phoneHint=!1;try{localStorage.setItem("homeplan3d.phoneHint","0")}catch{}}}
                  >
                    ✕
                  </button>
                </div>`:b}
            ${this._diagInvite?m`<div class="fp3d-diag-invite" role="note">
                  <span><b>🛟 ${this.t("diag_title")}</b> ${this.t("diag_invite")}</span>
                  <span class="fp3d-diag-invite-buttons">
                    <button
                      class="fp3d-btn primary"
                      @click=${()=>{this.closeDiagInvite(),this._settingsDialog="diagnostics",this.loadDiagnostics()}}
                    >
                      ${this.t("diag_invite_look")}
                    </button>
                    <button class="fp3d-btn" @click=${()=>this.closeDiagInvite()}>${this.t("diag_invite_later")}</button>
                  </span>
                </div>`:b}
            ${this.renderMapStart(t)}
            ${this.houseTool?m`<div class="fp3d-tool-note">${this.t(this._tool==="energy"?"energy_only_note":"roof_only_note")}</div>`:b}
            <svg
              class="fp3d-plan fp3d-tool-${this._tool}"
              @pointerdown=${this.onPointerDown}
              @pointermove=${this.onPointerMove}
              @pointerup=${this.onPointerUp}
              @pointercancel=${this.onPointerUp}
              @pointerleave=${()=>{this.drag||(this._cursor=null)}}
              @wheel=${this.onWheel}
              @contextmenu=${this.onContextMenu}
            >
              ${this.renderBackground(t)} ${this.renderGrid()} ${this.renderGhost()} ${e?this.renderWalls(e.walls):b}
              ${t?this.renderSurroundPlan(t):b} ${t?this.renderOutdoor(t):b} ${t?this.renderRooms(t):b} ${t?this.renderFurniture(t):b}
              ${t?this.renderFreeWalls(t):b}
              ${t&&e?this.renderOpenings(t,e.walls):b} ${t?this.renderMeter(t):b}
              ${t&&this._tool==="select"?this.renderDevices(t):b}
              ${this.room&&this.isAdmin&&this._tool==="select"&&!this._openingId&&!this._furnitureId&&!this.isFixedItem("room",this.room.id)?this.renderHandles(this.room):b}
              ${t?this.renderOutdoorHandles(t):b}
              ${this.room&&this._tool==="select"?this.renderSplitMarks(this.room):b}
              ${t?this.renderHeadroom(t):b}
              ${this._tool==="roof"?z`${this.renderRoofSections()}${this.renderRoofWindows()}`:this._tool==="energy"?z`${this.renderRoofSections()}${this.renderSolarFields()}${this.renderCables()}${this.renderEnergyMarkers()}`:this._tool==="pool"&&t&&this.pipeRules?this.renderPoolPlan(t):b} ${this.renderDraft()} ${this.renderGuides()}
            </svg>
            ${this.renderContext()}
            <p class="fp3d-hint ${this._fixedHint?"fp3d-hint-fixed":""}">${t?this._bgMap?this.t(`bg_map_${this._bgMap.length+1}`):this._wallPick?this.t("hint_wall_pick"):this._fixedHint?this.t("fixed_drag_hint"):this._tool==="outdoor"&&this._outdoorFree?this.t("hint_outdoor_free"):this._tool==="pool"&&this._jointPlace?this.t("hint_joint_place"):this._tool==="pool"&&this._pipeMode?this.t(this.poolArea?this._pipeDraft?"hint_pipe_next":"hint_pipe_start":"hint_pipe_pool"):this._tool==="pool"?this.t("hint_pool_tech"):this.t(`hint_${this._tool}`):this.t("hint_empty")}</p>
          </div>
          ${this._split&&!this.narrow?m`<div class="fp3d-split-handle" title=${this.t("split_handle_hint")} @pointerdown=${this.onSplitDown}></div>`:b}
          ${this._split?this.render3d():b}
          </div>
        </div>
        ${this.renderAside(t)}
      </div>
    `}renderBackground(t){let e=t?.background,n=e?this._images[e.image_id]:void 0;if(!e||!n)return b;let[i,o]=this.toScreen([e.x,e.z]),s=e.width*this._view.scale,a=s*n.aspect,l=e.rotation??0,c=this.bgHandles();return z`<g transform="rotate(${l} ${i+s/2} ${o+a/2})">
      <image href=${n.url} x=${i} y=${o} width=${s} height=${a} opacity=${e.opacity} preserveAspectRatio="none" pointer-events=${c?"auto":"none"} data-bg="1" style=${c?"cursor:move":""} />
      ${c?z`<rect class="fp3d-bg-frame" x=${i} y=${o} width=${s} height=${a} />
          <circle class="fp3d-bg-handle" data-bg-handle="1" cx=${i+s} cy=${o+a} r="9" />
          <g class="fp3d-rotate" data-bg-rotate="1">
            <line x1=${i+s/2} y1=${o} x2=${i+s/2} y2=${o-30} />
            <circle cx=${i+s/2} cy=${o-30} r="16" class="fp3d-hit" />
            <circle cx=${i+s/2} cy=${o-30} r="8" />
            <path d="M${i+s/2-4} ${o-31}a4 4 0 1 1 2 3.5" />
          </g>`:b}
    </g>${this.renderBgRuler()}`}bgHandles(){return!!this.floor?.background&&this.isAdmin&&this._tool==="select"&&this._bgEdit}renderMapStart(t){if(!this.isAdmin||!t||t.rooms.length||t.id!==Ci(this._doc)||this._mapStartOff||this._diagInvite)return b;let e=!!ss(this._doc),n=()=>{this._mapStartOff=!0;try{localStorage.setItem("homeplan3d.mapStart","0")}catch{}};return m`<div class="fp3d-diag-invite" role="note">
      <span><b>🗺 ${this.t("map_start_title")}</b> ${this.t(e?"map_start_ready":"map_start_text")}</span>
      <span class="fp3d-diag-invite-buttons">
        ${e?b:m`<button class="fp3d-btn primary" @click=${()=>this._settingsDialog="surroundings"}>${this.t("map_start_load")}</button>`}
        <button class="fp3d-btn" @click=${n}>${this.t(e?"map_start_ok":"diag_invite_later")}</button>
      </span>
    </div>`}renderBgRuler(){let t=this._bgMap?.length?this._bgMap:this._bgLevel?.length?this._bgLevel:this._bgRuler;if(!t?.length)return b;let e=t.map(n=>this.toScreen(n));return z`<g class="fp3d-bg-ruler">
      ${[0,2].map(n=>e[n+1]?z`<line x1=${e[n][0]} y1=${e[n][1]} x2=${e[n+1][0]} y2=${e[n+1][1]} />`:b)}
      ${e.map(([n,i])=>z`<circle cx=${n} cy=${i} r="6" />`)}
    </g>`}applyBgLevel(t,e){let n=this.floor?.background,i=n?this._images[n.image_id]:void 0;if(this._bgLevel=null,!n||!i||Math.hypot(e[0]-t[0],e[1]-t[1])<.05)return;let o=Math.atan2(e[1]-t[1],e[0]-t[0]),s=Math.round(o/(Math.PI/2))*(Math.PI/2)-o;if(Math.abs(s)<1e-4)return;let a=n.width*i.aspect,l=[n.x+n.width/2,n.z+a/2],c=l[0]-t[0],d=l[1]-t[1],p=[t[0]+c*Math.cos(s)-d*Math.sin(s),t[1]+c*Math.sin(s)+d*Math.cos(s)],u=(n.rotation??0)+s*180/Math.PI;u=Math.round((((u+180)%360+360)%360-180)*100)/100,this.updateFloor({background:{...n,rotation:u,x:k(p[0]-n.width/2),z:k(p[1]-a/2)}})}nearMapCorner(t){let e=t,n=Math.max(2,qi*2/this._view.scale);for(let i of ma(this._doc)){let o=Math.hypot(i[0]-t[0],i[1]-t[1]);o<n&&(n=o,e=i)}return e}applyBgMap([t,e,n,i]){let o=this.floor?.background,s=o?this._images[o.image_id]:void 0;this._bgMap=null;let a=Math.hypot(e[0]-t[0],e[1]-t[1]),l=Math.hypot(i[0]-n[0],i[1]-n[1]);if(!o||!s||a<.05||l<.05)return;let c=l/a,d=Math.atan2(i[1]-n[1],i[0]-n[0])-Math.atan2(e[1]-t[1],e[0]-t[0]),p=o.width*s.aspect,u=o.x+o.width/2-t[0],h=o.z+p/2-t[1],f=n[0]+c*(u*Math.cos(d)-h*Math.sin(d)),_=n[1]+c*(u*Math.sin(d)+h*Math.cos(d)),v=(o.rotation??0)+d*180/Math.PI,g=o.width*c;this.updateFloor({background:{...o,width:k(g),rotation:Math.round((((v+180)%360+360)%360-180)*100)/100,x:k(f-g/2),z:k(_-p*c/2)}})}applyBgRuler(t){let n=this.floor?.background,i=this._bgRuler,o=n?this._images[n.image_id]:void 0;if(!n||!o||!i||i.length<2||!(t>0))return;let s=Math.hypot(i[1][0]-i[0][0],i[1][1]-i[0][1]);if(s<1e-4)return;let a=t/s,l=n.width*o.aspect,c=[n.x+n.width/2,n.z+l/2],d=i[0],p=[d[0]+a*(c[0]-d[0]),d[1]+a*(c[1]-d[1])],u=n.width*a,h=l*a;this.updateFloor({background:{...n,width:k(u),x:k(p[0]-u/2),z:k(p[1]-h/2)}}),this._bgRuler=null,this._bgRulerLen=0}bgLocal(t,e,n){let i=t.width*n,o=t.x+t.width/2,s=t.z+i/2,a=-(t.rotation??0)*Math.PI/180,l=e[0]-o,c=e[1]-s;return[o+l*Math.cos(a)-c*Math.sin(a)-t.x,s+l*Math.sin(a)+c*Math.cos(a)-t.z]}renderGrid(){let{scale:t}=this._view,{w:e,h:n}=this._size,i=t>=90?.1:t>=30?.5:1,o=t>=20?1:5,[s,a]=this.toWorld(0,0),[l,c]=this.toWorld(e,n),d=[],p=(f,_)=>{for(let v=Math.ceil(s/f)*f;v<=l;v+=f){let g=this.toScreen([v,0])[0];d.push(z`<line class=${_} x1=${g} y1="0" x2=${g} y2=${n} />`)}for(let v=Math.ceil(a/f)*f;v<=c;v+=f){let g=this.toScreen([0,v])[1];d.push(z`<line class=${_} x1="0" y1=${g} x2=${e} y2=${g} />`)}};i<o&&p(i,"fp3d-grid-minor"),p(o,"fp3d-grid-major");let[u,h]=this.toScreen([0,0]);return d.push(z`<circle class="fp3d-origin" cx=${u} cy=${h} r="3" />`),z`<g pointer-events="none">${d}</g>`}renderGhost(){let t=this._doc?.floors.findIndex(n=>n.id===this._floorId)??-1,e=t>0?this._doc.floors[t-1]:void 0;return e?z`<g pointer-events="none">${e.rooms.map(n=>z`<polygon class="fp3d-ghost" points=${n.points.map(i=>this.toScreen(i).join(",")).join(" ")} />`)}</g>`:b}renderWalls(t){let e=this.floor?.height??2.5;return z`<g pointer-events="none">${t.map(n=>{let i=n.height!==void 0&&n.height<e-.01,o=`fp3d-wall${n.exterior?" fp3d-wall-ext":""}${i?" fp3d-wall-low":""}`;return z`<polygon class=${o} points=${n.footprint.map(s=>this.toScreen(s).join(",")).join(" ")} />`})}</g>`}edgeParts(t,e){let n=this.edgeGroups().flatMap(i=>i.filter(o=>o.room_id===t.id&&o.edge===e).map(o=>o.t0));return n.length?[...new Set(n)].sort((i,o)=>i-o):[0]}edgeGroups(){let t=this.floor;if(!t)return[];let{wall_exterior:e,wall_interior:n}=this._doc.settings,i=this._edgeGroupsCache;if(i&&i.rooms===t.rooms&&i.walls===t.walls&&i.ext===e&&i.int===n)return i.groups;let o=Ot(t.rooms,{exterior:e,interior:n},t.walls??[]),s=[...o.walls.map(a=>a.sources),...o.noWalls];return this._edgeGroupsCache={rooms:t.rooms,walls:t.walls,ext:e,int:n,groups:s},s}_edgeGroupsCache=null;edgeSources(t,e,n){let i=n===void 0?void 0:this.edgeParts(t,e)[n],o=a=>a.room_id===t.id&&a.edge===e&&(i===void 0||Math.abs(a.t0-i)<1e-6),s=this.edgeGroups().filter(a=>a.some(o)).flat();return s.some(o)?s:[...s,{room_id:t.id,edge:e,t0:i??0,t1:0}]}sourceHeight(t){let e=this.floor?.rooms.find(o=>o.id===t.room_id),n=e?.wall_heights?.[t.edge]??null;if(!Array.isArray(n))return n;let i=this.edgeParts(e,t.edge).findIndex(o=>Math.abs(o-t.t0)<1e-6);return n[Math.max(0,i)]??null}setEdgeSlope(t,e,n){this.isAdmin&&this.change((i,o)=>{let s=o.rooms.find(l=>l.id===t.id);if(!s)return;let a=(s.wall_slopes??[]).slice(0,s.points.length);for(;a.length<s.points.length;)a.push(null);a[e]=n?[Math.round(Math.max(.05,n[0])*1e3)/1e3,Math.round(Math.max(.05,n[1])*1e3)/1e3]:null,s.wall_slopes=a.every(l=>!l)?void 0:a})}setEdgeHeight(t,e,n,i){let o=this.floor;if(!o||!this.isAdmin)return;let a=this.edgeSources(t,e,i).map(l=>{let c=o.rooms.find(u=>u.id===l.room_id),d=c?this.edgeParts(c,l.edge):[0],p=i===void 0&&l.room_id===t.id&&l.edge===e;return{s:l,n:d.length,k:p?-1:Math.max(0,d.findIndex(u=>Math.abs(u-l.t0)<1e-6))}});this.change((l,c)=>{for(let{s:d,n:p,k:u}of a){let h=c.rooms.find(_=>_.id===d.room_id);if(!h)continue;let f=(h.wall_heights??[]).slice(0,h.points.length);for(;f.length<h.points.length;)f.push(null);if(p<=1||u<0)f[d.edge]=n;else{let _=f[d.edge],v=Array.isArray(_)?[..._]:new Array(p).fill(typeof _=="number"?_:null);for(;v.length<p;)v.push(null);v[u]=n,f[d.edge]=v.every(g=>g===v[0])?v[0]:v}h.wall_heights=f.every(_=>_===null)?void 0:f}})}renderCameraDetections(t){if(!this.hass)return b;let e=this.hass,n=this.floor?.placements.find(h=>h.entity_id===t),i=Array.isArray(n?.detect_sensors)?n.detect_sensors:null,o=Hr(e,t),s=mp(e,t),a=[...new Set(s.map(h=>hp(e,h)))],l=kt("camera_cockpit"),c=this.isAdmin,d=h=>this.updateDevice({detect_sensors:h}),p=h=>h.startsWith("binary_sensor.")&&["motion","occupancy","presence"].includes(String(e.states[h]?.attributes.device_class)),u=[...new Set([...o,...i??[]])];return m`<p class="fp3d-sub fp3d-wide">
        ${s.length?m`${l?"":"\u{1F512} "}${this.t("camera_detect_found",{kinds:a.map(h=>this.t(`detect_${h}`)).join(", "),n:s.length})}`:this.t("camera_detect_none")}
      </p>
      <label class="fp3d-check fp3d-wide" title=${this.t("camera_detect_choose_hint")}
        ><input type="checkbox" .checked=${i!==null} ?disabled=${!c} @change=${h=>d(h.target.checked?[...o]:null)} />
        ${this.t("camera_detect_choose")}</label
      >
      ${i!==null?m`${u.map(h=>m`<label class="fp3d-check fp3d-wide fp3d-indent"
                  ><input type="checkbox" .checked=${i.includes(h)} ?disabled=${!c} @change=${f=>d(f.target.checked?[...i,h]:i.filter(_=>_!==h))} />
                  ${ht(e,h)} <span class="fp3d-sub">${h}</span></label
                >`)}
            ${this.entitySelect(this.t("camera_detect_add"),null,void 0,this.entityOptions(this.detectFilter(p,u)),h=>{h&&h!=="none"&&d([...i,h])})}`:b}`}_detectFilter=null;detectFilter(t,e){let n=e.join(",");return this._detectFilter?.key!==n&&(this._detectFilter={key:n,fn:i=>t(i)&&!e.includes(i)}),this._detectFilter.fn}splitEdge(t,e,n){if(!this.isAdmin)return;let i=t.points,o=Math.hypot(i[(e+1)%i.length][0]-i[e][0],i[(e+1)%i.length][1]-i[e][1]),s=this.edgeParts(t,e),a=n===void 0?0:s[n],l=n===void 0?o:s[n+1]??o;if(l-a<.4)return;let c=Math.round((a+l)/2*100)/100;this.change((d,p)=>{let u=p.rooms.find(_=>_.id===t.id);if(!u)return;let h=(u.wall_splits??[]).slice(0,u.points.length);for(;h.length<u.points.length;)h.push(null);h[e]=[...h[e]??[],c].sort((_,v)=>_-v),u.wall_splits=h;let f=u.wall_heights?.[e];if(Array.isArray(f)){let _=n??0;f.splice(_+1,0,f[_]??null)}})}moveSplit(t,e,n,i){let o=t.points,s=Math.hypot(o[(e+1)%o.length][0]-o[e][0],o[(e+1)%o.length][1]-o[e][1]),a=this.edgeParts(t,e).filter(c=>Math.abs(c-n)>.001&&c>0),l=Math.max(.1,Math.min(s-.1,Math.round(i*100)/100));a.some(c=>Math.abs(c-l)<.1)&&(l=n),this.change((c,d)=>{let u=d.rooms.find(f=>f.id===t.id)?.wall_splits?.[e];if(!u)return;let h=u.findIndex(f=>Math.abs(f-n)<.001);h>=0&&(u[h]=l),u.sort((f,_)=>f-_)})}joinSplit(t,e,n,i){this.change((o,s)=>{let a=s.rooms.find(d=>d.id===t.id);if(!a?.wall_splits?.[e])return;let l=a.wall_splits[e].filter(d=>Math.abs(d-n)>.001);a.wall_splits[e]=l.length?l:null,a.wall_splits.every(d=>!d)&&(a.wall_splits=void 0);let c=a.wall_heights?.[e];Array.isArray(c)&&(c.splice(i,1),c.every(d=>d===c[0])&&(a.wall_heights[e]=c[0]??null))})}renderSplitMarks(t){let e=t.points;return z`${(t.wall_splits??[]).flatMap((n,i)=>{if(!n||i>=e.length)return[];let o=e[i],s=e[(i+1)%e.length],a=Math.hypot(s[0]-o[0],s[1]-o[1])||1,l=(s[0]-o[0])/a,c=(s[1]-o[1])/a;return n.map(d=>{let[p,u]=this.toScreen([o[0]+l*d,o[1]+c*d]);return z`<line class="fp3d-split-mark" x1=${p-c*7} y1=${u+l*7} x2=${p+c*7} y2=${u-l*7} />`})})}`}renderEdgeHeights(t){let e=this.floor.height,n=t.points.length,i=this._doc.settings,o=new Set;for(let c of Ot(this.floor.rooms,{exterior:i.wall_exterior,interior:i.wall_interior},this.floor.walls??[]).walls)if(c.exterior)for(let d of c.sources)d.room_id===t.id&&o.add(d.edge);let s=(c,d)=>this.change((p,u)=>{let h=u.rooms.find(_=>_.id===t.id);if(!h)return;let f=(h.wall_thickness??[]).slice(0,h.points.length);for(;f.length<h.points.length;)f.push(null);f[c]=d,h.wall_thickness=f.every(_=>_===null)?void 0:f}),a=c=>{this.updateRoom({wall_color:c,wall_colors:null}),c&&this.showWallColours()},l=(c,d)=>{let p=t.wall_colors?[...t.wall_colors]:t.points.map(()=>null);for(;p.length<t.points.length;)p.push(null);p[c]=d,this.updateRoom({wall_colors:p.some(Boolean)?p:null}),d&&this.showWallColours()};return m`<div class="fp3d-edge-box">
      <h4>${this.t("wall_settings")}</h4>
      <div class="fp3d-wall-all">
        <span>🎨 ${this.t("wall_colors_all")}</span>
        <input type="color" title=${this.t("wall_colors")} ?disabled=${!this.isAdmin} .value=${t.wall_color??"#f0ede8"} @change=${c=>a(c.target.value)} />
        ${this.isAdmin&&t.wall_color?m`<button class="fp3d-btn" title=${this.t("color_reset")} @click=${()=>a(null)}>↺</button>`:b}
      </div>
      <div class="fp3d-swatches">
        ${Yg.map(([c,d])=>m`<button class="fp3d-swatch" title=${c} style="background:${d}" ?disabled=${!this.isAdmin} @click=${()=>a(d)}></button>`)}
      </div>
      <p class="fp3d-sub">${this.t("wall_colors_hint")}</p>
      ${t.points.flatMap((c,d)=>{let p=t.points[(d+1)%n],u=Math.hypot(p[0]-c[0],p[1]-c[1]),h=t.wall_heights?.[d]??null,f=t.wall_slopes?.[d]??null,_=()=>this._edgeHi=d,v=()=>this._edgeHi=null,g=this.edgeParts(t,d);return(g.length>1?g.map((y,x)=>x):[void 0]).map(y=>{let x=y===void 0?Array.isArray(h)?h[0]??null:h:Array.isArray(h)?h[y]??null:h,M=x!==0&&this.edgeSources(t,d,y).some(A=>this.sourceHeight(A)===0)?0:x,I=y===void 0?u:(g[y+1]??u)-g[y],$=A=>this.setEdgeHeight(t,d,A,y);return m`<div
            class="fp3d-edge-height${d===this._edgeHi?" fp3d-edge-on":""}${M!==null?" fp3d-edge-low":""}"
            @mouseenter=${_}
            @mouseleave=${v}
            @focusin=${_}
            @focusout=${v}
          >
            <span
              ><b>${this.t("wall_n",{a:d+1,b:(d+1)%n+1})}${y===void 0?"":` \xB7 ${this.t("wall_part",{n:y+1})}`}</b><br /><span class="fp3d-muted"
                >${this.m(I,2)}</span
              ></span
            >
            ${M===0?m`<span class="fp3d-muted">${this.t("wall_none")}</span>`:f&&y===void 0?m`${this.len(this.t("wall_slope_start",{n:d+1}),f[0],A=>this.setEdgeSlope(t,d,[A,f[1]]),.05,.05)}
                  ${this.len(this.t("wall_slope_end",{n:(d+1)%n+1}),f[1],A=>this.setEdgeSlope(t,d,[f[0],A]),.05,.05)}`:this.len(this.t("wall_height"),M??e,A=>$(A>=e-.005?null:Math.max(.05,A)),.05,.05)}
            ${this.isAdmin&&y===void 0&&M!==0?m`<button class="fp3d-btn" aria-pressed=${!!f} title=${this.t("wall_slope_hint")} @click=${()=>this.setEdgeSlope(t,d,f?null:[M??e,M??e])}>◢ ${this.t("wall_slope")}</button>`:b}
            ${this.isAdmin&&M!==null?m`<button class="fp3d-btn" title=${this.t("wall_height_full")} @click=${()=>$(null)}>↥</button>`:b}
            ${this.isAdmin&&M!==0?m`<button class="fp3d-btn" title=${this.t("wall_none_hint")} @click=${()=>$(0)}>${this.t("wall_none")}</button>`:b}
            ${this.isAdmin&&I>=.4?m`<button class="fp3d-btn" title=${this.t("wall_split_hint")} @click=${()=>this.splitEdge(t,d,y)}>✂</button>`:b}
            ${(y===void 0||y===0)&&M!==0?m`<button class="fp3d-btn" title=${this.t("wall_view_open")} @click=${()=>this.openWallView(t.id,d)}>▦</button>`:b}
            ${(y===void 0||y===0)&&M!==0?m`<span class="fp3d-wall-colour${t.wall_colors?.[d]?" fp3d-wall-colour-own":""}"
                  ><input
                    type="color"
                    title=${this.t("wall_color_n",{n:d+1})}
                    aria-label=${this.t("wall_color_n",{n:d+1})}
                    ?disabled=${!this.isAdmin}
                    .value=${t.wall_colors?.[d]??t.wall_color??"#f0ede8"}
                    @change=${A=>l(d,A.target.value)}
                  />${this.isAdmin&&t.wall_colors?.[d]?m`<button class="fp3d-btn" title=${this.t("color_reset")} @click=${()=>l(d,null)}>↺</button>`:b}</span
                >`:b}
            ${(y===void 0||y===0)&&M!==0?m`<span class="fp3d-wide fp3d-split-row" title=${this.t("wall_thickness_hint")}
                  >${this.len(this.t("edge_thickness"),t.wall_thickness?.[d]??(o.has(d)?i.wall_exterior:i.wall_interior),A=>{let H=o.has(d)?i.wall_exterior:i.wall_interior,E=Math.min(1.5,Math.max(.02,Math.round(A*1e3)/1e3));s(d,Math.abs(E-H)<5e-4?null:E)},.01,.02)}
                  ${this.isAdmin&&t.wall_thickness?.[d]!=null?m`<button class="fp3d-btn" title=${this.t("wall_thickness_reset")} @click=${()=>s(d,null)}>↺</button>`:b}</span
                >`:b}
            ${y!==void 0&&y>0&&(t.wall_splits?.[d]??[]).some(A=>Math.abs(A-g[y])<.001)?m`<span class="fp3d-wide fp3d-split-row"
                  >${this.len(this.t("wall_split_at"),g[y],A=>this.moveSplit(t,d,g[y],A),.05,.1)}
                  ${this.isAdmin?m`<button class="fp3d-btn" title=${this.t("wall_join_hint")} @click=${()=>this.joinSplit(t,d,g[y],y)}>⨉</button>`:b}</span
                >`:b}
          </div>`})})}
      <p class="fp3d-sub">${this.t("room_wall_hint")}</p>
    </div>`}renderOutdoorHandles(t){let e=this._outdoorId?t.outdoor.find(a=>a.id===this._outdoorId):void 0;if(!e||!this.isAdmin||this._tool!=="select"&&!(this._tool==="pool"&&!this._pipeMode)||this._doc.settings.lock_plan)return b;if(e.pool_shape){let a=zt(e.points),l=[[a.x0,a.z0],[a.x1,a.z0],[a.x1,a.z1],[a.x0,a.z1]];return z`${l.map((c,d)=>{let[p,u]=this.toScreen(c);return z`<g class="fp3d-vertex fp3d-box-corner" data-out-box=${`${e.id}:${d}`}><circle cx=${p} cy=${u} r="16" class="fp3d-hit" /><rect x=${p-5} y=${u-5} width="10" height="10" /></g>`})}`}let n=e.points.length,[i,o]=this.toScreen(Tt(e.points)),s=Array.from({length:e.open?n-1:n},(a,l)=>{let c=e.points[l],d=e.points[(l+1)%n],[p,u]=this.toScreen(c),[h,f]=this.toScreen(d),_=Math.hypot(h-p,f-u),v=(p+h)/2,g=(u+f)/2,w=-(f-u),y=h-p,x=Math.hypot(w,y)||1;w/=x,y/=x,w*(v-i)+y*(g-o)<0&&(w=-w,y=-y);let M=Math.hypot(d[0]-c[0],d[1]-c[1]);return z`${_>50?Math.abs(w)>Math.abs(y)?z`<text class="fp3d-dim" style="text-anchor:${w>0?"start":"end"}" x=${v+w*13} y=${g+y*13+4}>${this.m(M,2)}</text>`:z`<text class="fp3d-dim" x=${v+w*16} y=${g+y*16+4}>${this.m(M,2)}</text>`:b}${_>36?z`<g data-out-mid=${`${e.id}:${l}`} class="fp3d-mid"><circle cx=${v} cy=${g} r="14" class="fp3d-hit" /><circle cx=${v} cy=${g} r="6" /><path d="M${v-3} ${g}h6M${v} ${g-3}v6" /></g>`:b}`});return z`${s}${e.points.map((a,l)=>{let[c,d]=this.toScreen(a);return z`<g class="fp3d-vertex" data-out-vertex=${`${e.id}:${l}`}><circle cx=${c} cy=${d} r="16" class="fp3d-hit" /><circle cx=${c} cy=${d} r="6" /></g>
        <text class="fp3d-vertex-no" x=${c+9} y=${d-9}>${l+1}</text>`})}`}renderOutdoor(t){return z`<g>${t.outdoor.map(e=>{let n=e.points.map(l=>this.toScreen(l).join(",")).join(" "),[i,o]=this.toScreen(Tt(e.points)),s=zt(e.points),a=Math.min(s.x1-s.x0,s.z1-s.z0)*this._view.scale>40;return z`<g data-outdoor=${e.id} class=${`fp3d-out fp3d-out-${e.type}${e.id===this._outdoorId?" fp3d-out-sel":""}`}>
        <polygon points=${n} />
        ${a?z`<text x=${i} y=${o+4}>${this.t(`out_${e.type}`)}</text>`:b}
        ${Ol(e).map(l=>{let c=Math.hypot(l.q[0]-l.p[0],l.q[1]-l.p[1])||1,d=_=>this.toScreen([l.p[0]+(l.q[0]-l.p[0])*_/c,l.p[1]+(l.q[1]-l.p[1])*_/c]),[p,u]=d(l.s0),[h,f]=d(l.s1);return z`<line class="fp3d-gate" x1=${p} y1=${u} x2=${h} y2=${f} />`})}
      </g>`})}</g>`}renderFenceGates(t){let e=this.isAdmin,n=t.gates??[],i=t.points.length,o=Array.from({length:t.open?i-1:i},(d,p)=>{let u=t.points[p],h=t.points[(p+1)%i];return{i:p,len:Math.hypot(h[0]-u[0],h[1]-u[1])}}),s=(d,p)=>this.updateOutdoor({gates:n.map(u=>u.id===d?{...u,...p}:u)}),a=()=>{let d=o.reduce((p,u)=>u.len>p.len?u:p,o[0]);!d||d.len<.5||this.updateOutdoor({gates:[...n,{id:q("gate"),edge:d.i,at:k(d.len/2),width:Math.min(1,k(d.len-.2))}]})},l=this.entityOptions(d=>/^(cover|switch|input_boolean|lock)\./.test(d)),c=this.entityOptions(d=>d.startsWith("binary_sensor."));return m`<div class="fp3d-wide fp3d-gates">
      <p class="fp3d-sub">${this.t("gate_hint")}</p>
      ${n.map((d,p)=>m`<fieldset class="fp3d-gate-box">
          <legend>${this.t("gate_n",{n:p+1})}</legend>
          <div class="fp3d-form">
            <label class="fp3d-field"
              >${this.t("gate_edge")}
              <select ?disabled=${!e} @change=${u=>s(d.id,{edge:Number(u.target.value)})}>
                ${o.map(u=>m`<option value=${u.i} ?selected=${u.i===d.edge}>${this.t("gate_edge_n",{n:u.i+1,len:u.len.toFixed(1)})}</option>`)}
              </select></label
            >
            <label class="fp3d-field"
              >${this.t("gate_kind")}
              <select ?disabled=${!e} @change=${u=>{let h=u.target.value;s(d.id,{kind:h==="swing"?void 0:h,width:h==="swing"?Math.min(d.width,1.2):Math.max(d.width,3)})}}>
                ${zl.map(u=>m`<option value=${u} ?selected=${u===(d.kind??"swing")}>${this.t(`gate_kind_${u}`)}</option>`)}
              </select></label
            >
            ${this.len(this.t("gate_at"),d.at,u=>s(d.id,{at:Math.max(0,k(u))}),.05,0)}
            ${this.len(this.t("width"),d.width,u=>s(d.id,{width:Math.min(20,Math.max(.3,k(u)))}),.05,.3)}
            <label class="fp3d-check fp3d-wide"
              ><input type="checkbox" .checked=${!!d.flip} ?disabled=${!e} @change=${u=>s(d.id,{flip:u.target.checked||void 0})} />
              ${this.t(d.kind==="slide"?"gate_flip_slide":"gate_flip")}</label
            >
            ${d.kind==="slide"?b:m`<label class="fp3d-check fp3d-wide"
                  ><input type="checkbox" .checked=${!!d.outward} ?disabled=${!e} @change=${u=>s(d.id,{outward:u.target.checked||void 0})} />
                  ${this.t("gate_outward")}</label
                >`}
            ${this.entitySelect(this.t("gate_entity"),d.entity??null,void 0,l,u=>s(d.id,{entity:u==="none"?null:u}))}
            ${this.entitySelect(this.t("gate_contact"),d.contact??null,void 0,c,u=>s(d.id,{contact:u==="none"?null:u}))}
            ${this.num(this.t("gate_time"),d.time??(d.kind==="slide"?15:4),u=>s(d.id,{time:Math.max(1,Math.min(300,Math.round(u)))}),1)}
          </div>
          ${e?m`<button class="fp3d-link" @click=${()=>this.updateOutdoor({gates:n.filter(u=>u.id!==d.id)})}>${this.t("gate_remove")}</button>`:b}
        </fieldset>`)}
      ${e?m`<button class="fp3d-btn" @click=${a}>${this.t("gate_add")}</button>`:b}
    </div>`}renderOutdoorZone(t){let e=this.isAdmin,n=Object.values(this.hass?.areas??{}).sort((i,o)=>i.name.localeCompare(o.name));return m`<label class="fp3d-field fp3d-wide" title=${this.t("outdoor_area_hint")}
        >${this.t("area")}
        <select
          ?disabled=${!e}
          @change=${i=>{let o=i.target.value||null,s=(t.name??"").trim()||(o?this.hass?.areas?.[o]?.name??null:null);this.updateOutdoor({area_id:o,name:o?s:t.name??null})}}
        >
          <option value="" ?selected=${!t.area_id}>${this.t("no_area")}</option>
          ${n.map(i=>m`<option value=${i.area_id} ?selected=${i.area_id===t.area_id}>${i.name}</option>`)}
        </select></label
      >
      ${t.area_id?m`<label class="fp3d-field fp3d-wide"
            >${this.t("room_name")}
            <input .value=${t.name??""} ?disabled=${!e} @change=${i=>this.updateOutdoor({name:i.target.value.trim()||null})}
          /></label>`:b}
      <p class="fp3d-sub fp3d-wide">${this.t("outdoor_area_hint")}</p>
      ${t.area_id?this.renderOutdoorDevices(t):b}`}renderOutdoorDevices(t){let e=this.hass,n=this.floor,i=n?ai(n).find(h=>h.id===t.id):void 0;if(!e||!n||!i)return b;let o=i.area_id?e.areas?.[i.area_id]?.name:void 0,s=bo(e,ze(e,i.area_id).filter(h=>Be(ot(h)))),a=new Set([...n.placements.filter(h=>B([h.x,h.z],i.points)).map(h=>h.entity_id),...n.furniture.filter(h=>Kt(h.type)&&h.entity&&B([h.x,h.z],i.points)).map(h=>h.entity)]),l=s.map(h=>h.primary).filter(h=>!a.has(h)),c=new Set(t.panel??[]),d=new Set(t.hidden??[]),p=new Set(t.no_state??[]),u=(h,f)=>h.has(f)?[...h].filter(_=>_!==f):[...h,f];return s.length?m`<div class="fp3d-wide">
      <h4 class="fp3d-lib-head">${this.t("devices")}</h4>
      ${s.map(h=>m`<div class="fp3d-row fp3d-dev-row ${d.has(h.primary)?"fp3d-dev-hidden":""}">
          <button class="fp3d-dev-name ${a.has(h.primary)?"":"fp3d-muted"}" ?disabled=${!a.has(h.primary)} @click=${()=>this.selectItem("device",h.primary)}>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d=${Ii(ot(h.primary))} />
            </svg>
            <span>${ht(e,h.primary,o)}</span>
          </button>
          ${this.isAdmin?m`<button
                  class="fp3d-pin ${d.has(h.primary)?"fp3d-pin-on":""}"
                  aria-pressed=${d.has(h.primary)}
                  title=${this.t(d.has(h.primary)?"panel_unhide":"panel_hide")}
                  @click=${()=>this.updateOutdoor({hidden:u(d,h.primary)})}
                >
                  ${d.has(h.primary)?"\u{1F648}":"\u{1F441}"}
                </button>
                ${d.has(h.primary)?b:m`<button
                      class="fp3d-pin ${p.has(h.primary)?"fp3d-pin-on":""}"
                      aria-pressed=${p.has(h.primary)}
                      title=${this.t(p.has(h.primary)?"panel_state_show":"panel_state_hide")}
                      @click=${()=>this.updateOutdoor({no_state:u(p,h.primary)})}
                    >
                      ${p.has(h.primary)?"\u2205":"Aa"}
                    </button>`}
                ${a.has(h.primary)?b:m`<button
                      class="fp3d-pin ${c.has(h.primary)?"fp3d-pin-on":""}"
                      aria-pressed=${c.has(h.primary)}
                      title=${this.t(c.has(h.primary)?"panel_unpin":"panel_pin")}
                      @click=${()=>this.updateOutdoor({panel:u(c,h.primary)})}
                    >
                      ${c.has(h.primary)?"\u2605":"\u2606"}
                    </button>`}`:b}
          ${this.isAdmin?a.has(h.primary)?m`<button class="fp3d-link" @click=${()=>this.removeDevice(h.primary)}>${this.t("devices_remove")}</button>`:m`<button class="fp3d-link" @click=${()=>this.placeDevices([h.primary],i)}>${this.t("devices_place")}</button>`:b}
        </div>`)}
      ${this.isAdmin&&l.length>1?m`<button class="fp3d-link fp3d-place-all" @click=${()=>this.placeDevices(l,i)}>${this.t("devices_place_all_n",{n:l.length})}</button>`:b}
    </div>`:m`<p class="fp3d-sub fp3d-wide">${this.t("devices_none")}</p>`}renderOutdoorForm(t){let e=this.isAdmin,n=mo(t.points),i=zt(t.points),o=(s,a)=>{let{x0:l,z0:c,x1:d,z1:p}=i;s==="x"&&([l,d]=[a,a+(d-l)]),s==="z"&&([c,p]=[a,a+(p-c)]),s==="w"&&(d=l+Math.max(.1,a)),s==="d"&&(p=c+Math.max(.1,a)),this.updateOutdoor({points:[[l,c],[d,c],[d,p],[l,p]].map(([u,h])=>[k(u),k(h)])})};return m`<section>
      <div class="fp3d-h3row"><h3>${this.t("outdoor")}</h3>${this.fixButton("outdoor",t.id)}</div>
      <div class="fp3d-form">
        <label class="fp3d-field fp3d-wide"
          >${this.t("outdoor_type")}
          <select ?disabled=${!e} @change=${s=>this.updateOutdoor({type:s.target.value})}>
            ${Es.map(s=>m`<option value=${s} ?selected=${s===t.type}>${this.t(`out_${s}`)}</option>`)}
          </select></label
        >
        ${Ne(t.type)?b:this.renderOutdoorZone(t)}
        ${n?m`${this.len(this.t("x"),i.x0,s=>o("x",s))} ${this.len(this.t("z"),i.z0,s=>o("z",s))}
            ${this.len(this.t("width"),i.x1-i.x0,s=>o("w",s),.01,.1)} ${this.len(this.t("depth"),i.z1-i.z0,s=>o("d",s),.01,.1)}`:b}
        ${Ne(t.type)?this.len(this.t("outdoor_height"),t.height??Is[t.type],s=>this.updateOutdoor({height:Math.min(6,Math.max(.1,k(s)))}),.05,.1):t.type==="balcony"?this.len(this.t("balcony_rail"),t.height??1,s=>this.updateOutdoor({height:Math.min(2,Math.max(.4,k(s)))}),.05,.4):b}
        ${this.len(this.t("outdoor_offset"),t.offset??0,s=>this.updateOutdoor({offset:Math.min(10,Math.max(-10,k(s)))||null}),.05)}
        ${t.type!=="pool"?m`${this.len(this.t("outdoor_slope"),t.slope??0,s=>this.updateOutdoor({slope:Math.min(20,Math.max(0,k(s)))||null}),.05,0)}
              <label class="fp3d-field"
                >${this.t("outdoor_slope_dir")}
                <select ?disabled=${!e} @change=${s=>this.updateOutdoor({slope_dir:s.target.value})}>
                  ${Al.map(s=>m`<option value=${s} ?selected=${s===(t.slope_dir??"x")}>${this.t(`slope_${s.replace("-","n")}`)}</option>`)}
                </select></label
              >`:b}
        ${t.type==="pool"?this.renderPoolShape(t):b}
        <label class="fp3d-check fp3d-wide" title=${this.t("outdoor_outline_hint")}
          ><input type="checkbox" .checked=${t.outline!==!1} ?disabled=${!e} @change=${s=>this.updateOutdoor({outline:s.target.checked?void 0:!1})} />
          ${this.t("outdoor_outline")}</label
        >
        ${t.type==="fence"||t.type==="pergola"?m`<label class="fp3d-check fp3d-wide" title=${this.t("outdoor_open_hint")}
              ><input type="checkbox" .checked=${!!t.open} ?disabled=${!e} @change=${s=>this.updateOutdoor({open:s.target.checked||void 0})} />
              ${this.t("outdoor_open")}</label
            >`:b}
        ${t.type==="fence"?this.renderFenceGates(t):b}
        ${t.type==="pergola"?m`<label class="fp3d-check fp3d-wide"
              ><input type="checkbox" .checked=${!!t.bracing} ?disabled=${!e} @change=${s=>this.updateOutdoor({bracing:s.target.checked||void 0})} />
              ${this.t("outdoor_bracing")}</label
            >`:b}
        <label class="fp3d-check fp3d-wide" title=${this.t("outdoor_cut_hint")}
          ><input type="checkbox" .checked=${!!t.cut} ?disabled=${!e} @change=${s=>this.updateOutdoor({cut:s.target.checked||void 0})} />
          ${this.t("outdoor_cut")}</label
        >
      </div>
      ${t.slope?m`<p class="fp3d-sub">${this.t("outdoor_slope_hint")}</p>`:b}
      <p class="fp3d-sub">${this.t("outdoor_hint")}</p>
      ${this.renderOutdoorPoints(t,n)}
      ${this.renderModuleFields(t)}
      ${e?m`<div class="fp3d-actions">
            <button class="fp3d-btn" @click=${()=>this.duplicateOutdoor()}>${this.t("duplicate")}</button>
            <button class="fp3d-btn fp3d-danger" @click=${()=>this.deleteOutdoor()}>${this.t("delete")}</button>
          </div>`:b}
    </section>`}openWallView(t,e,n=null){this._wallView={roomId:t,edge:e},this._wallSel=n,this._wallMulti=[],this._wallSingle=!1,this._wallGap=null,this._wallFrame=null,this.wallDrag=null}wallSelection(){if(this._wallMulti.length)return this._wallMulti;let t=this._wallSel?this.floor?.furniture.find(e=>e.id===this._wallSel):void 0;return t?t.group&&!this._wallSingle?(this.floor?.furniture??[]).filter(e=>e.group===t.group).map(e=>e.id):[t.id]:[]}wallToggle(t){let e=this.wallSelection(),n=this.withGroups([t]),i=e.includes(t)?e.filter(o=>!n.includes(o)):[...new Set([...e,...n])];this.wallChoose(i,t)}wallChoose(t,e=t[0]??null){this._wallSingle=!1,this._wallSel=t.length?e&&t.includes(e)?e:t[0]:null,this._wallMulti=[];let n=this.wallSelection();t.length>1&&!(t.length===n.length&&t.every(i=>n.includes(i)))&&(this._wallMulti=t),this._wallGap=null}moveSetOnWall(t,e,n,i,o=this._doc,s=!0){let a=new Set(e);this.change((l,c)=>{for(let d of c.furniture)a.has(d.id)&&(Object.assign(d,Wo(t,d,n)),i!==null&&ke(d)&&(d.mount_y=Math.round(Math.min(bs,Math.max(this.minMountY(d,c),Vt(c,d)+i))*1e3)/1e3))},o,s)}wallGapAt(t,e,n,i,o){let s=o<1.2,a=t.length,l=[...Ye(t,e,n).filter(p=>s?p.y0<1:p.y1>1.2).map(p=>[p.s0,p.s1]),...Kn(t,e).filter(p=>s?p.y0<.9:p.y1>1.2).map(p=>[p.s0,p.s1])];if(l.some(([p,u])=>i>p&&i<u))return null;let c=Math.max(0,...l.filter(([,p])=>p<=i).map(([,p])=>p)),d=Math.min(a,...l.filter(([p])=>p>=i).map(([p])=>p));return d-c>=.1?{s0:Math.round(c*1e3)/1e3,s1:Math.round(d*1e3)/1e3,low:s}:null}openWallViewFor(t){let e=this.floor;if(!e)return;let n=e.rooms.find(s=>s.points.length>=3&&B([t.x,t.z],s.points));if(!n)return;let i=-1,o=1/0;n.points.forEach((s,a)=>{let l=n.points[(a+1)%n.points.length],c=Math.hypot(l[0]-s[0],l[1]-s[1])||1,d=Math.max(0,Math.min(1,((t.x-s[0])*(l[0]-s[0])+(t.z-s[1])*(l[1]-s[1]))/(c*c))),p=Math.hypot(t.x-(s[0]+(l[0]-s[0])*d),t.z-(s[1]+(l[1]-s[1])*d));p<o&&(o=p,i=a)}),i>=0&&this.openWallView(n.id,i,t.id)}openRoomWalls(t){let e=this.floor;if(!e)return;let n=0,i=-1;t.points.forEach((o,s)=>{let a=Ye(qe(t,s),e,t).length;a>i&&(i=a,n=s)}),this.openWallView(t.id,n)}setWallView3d(t){this._wallView3d=t,this.wall3dKey="";try{localStorage.setItem("homeplan3d.wall3d",t?"1":"0")}catch{}}setupWall3d(t,e,n){let i=`${e.id}|${n}`;if(this.wall3dKey===i&&this.wall3dEl===t)return;let o=this.wall3dEl!==t;this.wall3dKey=i,this.wall3dEl=t,o&&t.addEventListener("pointerdown",s=>this.runDown3d(s),{capture:!0}),(async()=>{let s;for(let h=0;h<120&&!(s=t.viewer);h++)await new Promise(f=>setTimeout(f,50));o&&await new Promise(h=>setTimeout(h,250));let a=this.floor;if(!s||!a||this.wall3dKey!==i)return;if(!s.__npWall){s.__npWall=!0,s.updateWalls=function(){for(let f of this.floors)f.mask.standing.value=65535,f.mask.glass.value=0},s.labels.style.display="none";let h=new CSSStyleSheet;h.replaceSync(".fp3d-find-btn, .fp3d-find { display: none !important; }"),t.shadowRoot&&(t.shadowRoot.adoptedStyleSheets=[...t.shadowRoot.adoptedStyleSheets,h]),s.camera.fov=58,s.camera.updateProjectionMatrix(),s.controls.minRadius=.6,s.controls.leftDragTurns=!1}let l=qe(e,n),c=Math.max(1.5,...e.points.map(h=>_t(l,h).d)),d=me(l,l.length/2,0),p=a.elevation+(s.floorMap.get(a.id)?.y??0)+1.15;s.controls.maxRadius=Math.max(1.4,c-.25);let u=s.getView();u.target.set(d[0],p,d[1]),s.flyTo({...u,radius:Math.max(1.2,Math.min(c*.8,c-.35)),theta:Math.atan2(l.n[0],l.n[1]),phi:1.3},o?0:650),s.invalidate(),this.runLiftHandle()})()}runLiftHandle(){cancelAnimationFrame(this.liftRaf);let t=()=>{this.liftRaf=0;let e=this.wall3dEl,n=this.renderRoot.querySelector(".fp3d-wv-lift");if(!e?.isConnected||!this._wallView||!this._wallView3d||(this.liftRaf=requestAnimationFrame(t),!n))return;let i=this.floor,o=this._wallSel?i?.furniture.find(h=>h.id===this._wallSel):void 0,s=e.viewer;if(!o||!i||!s||!ke(o)||o.locked){n.hidden=!0;return}let a=Vt(i,o),l=i.elevation+(s.floorMap.get(i.id)?.y??0)+a+o.h,c=s.camera.position.clone().set(o.x,l+.12,o.z).project(s.camera);if(c.z>1){n.hidden=!0;return}n.hidden=!1;let d=e.getBoundingClientRect(),p=n.offsetParent?.getBoundingClientRect()??d;n.style.transform=`translate(${d.left-p.left+(c.x+1)/2*d.width}px, ${d.top-p.top+(1-c.y)/2*d.height}px)`;let u=n.querySelector("b");u&&(u.textContent=this.m(Math.round(a*100)/100,2))};this.liftRaf=requestAnimationFrame(t)}liftDown(t){let e=this.floor,n=this._wallSel?e?.furniture.find(d=>d.id===this._wallSel):void 0,o=this.wall3dEl?.viewer;if(!e||!n||!o||!this.isAdmin)return;t.preventDefault(),t.stopPropagation(),t.currentTarget.setPointerCapture(t.pointerId);let s=Math.hypot(o.camera.position.x-n.x,o.camera.position.z-n.z)||1,a=this.wall3dEl.clientHeight||1,l=e.rooms.find(d=>d.points.length>=3&&B([n.x,n.z],d.points)),c=Math.max(e.height,l?.ceiling_height??0);this.lift={id:n.id,y:Vt(e,n),startY:t.clientY,perPx:2*s*Math.tan(o.camera.fov*Math.PI/360)/a,base:this._doc,top:Math.max(0,c-n.h),moved:!1}}liftMove(t){let e=this.lift,n=this._wallView?this.floor?.rooms.find(s=>s.id===this._wallView.roomId):void 0;if(!e||!n)return;let i=(e.startY-t.clientY)*e.perPx;if(!e.moved&&Math.abs(t.clientY-e.startY)<3)return;e.moved=!0;let o=Math.min(e.top,Math.max(0,Math.round((e.y+i)*100)/100));this.moveOnWall(qe(n,this._wallView.edge),e.id,0,o,e.base,!1)}liftUp(){let t=this.lift;this.lift=null,t?.moved&&this.pushHistory(t.base)}wallPickTip=[0,0];toggleWallPick(t){let e=t.closest(".fp3d-toolbar")?.getBoundingClientRect(),n=t.getBoundingClientRect();this.wallPickTip=e?[n.left-e.left+n.width/2,n.bottom-e.top+8]:[0,0],this._wallPick=!this._wallPick}pickWall(t){let e=this.floor;if(!e)return;let n=null;for(let i of e.rooms){if(i.points.length<3)continue;let o=B(t,i.points)?-.25:0;i.points.forEach((s,a)=>{let l=i.points[(a+1)%i.points.length],c=(l[0]-s[0])**2+(l[1]-s[1])**2||1,d=Math.max(0,Math.min(1,((t[0]-s[0])*(l[0]-s[0])+(t[1]-s[1])*(l[1]-s[1]))/c)),p=Math.hypot(t[0]-(s[0]+(l[0]-s[0])*d),t[1]-(s[1]+(l[1]-s[1])*d));p<.6&&(!n||p+o<n.d)&&(n={room:i,edge:a,d:p+o})})}if(!n){let i=e.rooms.find(o=>o.points.length>=3&&B(t,o.points));if(!i)return;this._wallPick=!1,this.openRoomWalls(i),this.techPick&&this.enterTech();return}this._wallPick=!1,this.openWallView(n.room.id,n.edge),this.techPick&&this.enterTech()}techDoc3d(){let t=this._doc3d;if(this.techDocCache?.src===t)return this.techDocCache.doc;let e={...t,floors:t.floors.map(n=>({...n,furniture:n.furniture.filter(i=>Rt.includes(i.type))}))};return this.techDocCache={src:t,doc:e},e}techDocCache=null;enterTech(){this.techPick=!1,this._techMode=!0,this._wallSel=null,this._wallMulti=[],this._runSel=null,this._runDraft=null,this._feedKind=null,this._runMode="draw"}turnOnWall(t,e){let n=this._doc.settings.wall_interior;this.change((i,o)=>{let s=o.furniture.find(c=>c.id===t);if(!s)return;s.rotation=Math.round((e%360+360)%360);let[a,l]=kr(o,s,s.x,s.z,n,.6);Object.assign(s,{x:a,z:l})})}moveFromWall(t,e,n){this.change((i,o)=>{let s=o.furniture.find(a=>a.id===e);s&&(s.x=Math.round((s.x+t.n[0]*n)*1e3)/1e3,s.z=Math.round((s.z+t.n[1]*n)*1e3)/1e3)})}moveOnWall(t,e,n,i,o=this._doc,s=!0){this.change((a,l)=>{let c=l.furniture.find(d=>d.id===e);c&&(Object.assign(c,Wo(t,c,n)),i!==null&&(c.mount_y=Math.round(Math.min(bs,Math.max(this.minMountY(c,l),i))*1e3)/1e3))},o,s)}alongAxis(t,e){let n=this.wallTurn(t,e)*Math.PI/180;return Math.abs(Math.sin(n))<.05?"w":Math.abs(Math.cos(n))<.05?"d":null}resizeOnWall(t,e,n,i,o,s,a=this._doc,l=!0){this.change((c,d)=>{let p=d.furniture.find(h=>h.id===e);if(!p)return;let u=this.alongAxis(t,p);if(n!==null&&i!==null&&u&&i-n>=.05){let h=Xt(p).map(_=>_t(t,_).s),f=(Math.min(...h)+Math.max(...h))/2;p[u]=k(i-n),Object.assign(p,Wo(t,p,(n+i)/2-f))}if(o!==null||s!==null){let h=Vt(d,p),f=o??h,_=s??h+p.h;if(_-f<.03)return;p.h=k(_-f),o!==null&&ke(p)&&(p.mount_y=k(Math.max(this.minMountY(p,d),f)))}},a,l)}wallTurn(t,e){let n=Math.atan2(-t.n[0],t.n[1])*180/Math.PI;return((e.rotation-n)%360+360)%360}wallPicKey(t,e){return`${e.type}|${e.w}|${e.d}|${e.h}|${e.variant??""}|${Math.round(this.wallTurn(t,e))}`}async askWallPics(t,e){let n=e.filter(i=>!this.wallPicsAsked.has(this.wallPicKey(t,i)));if(n.length){for(let i of n)this.wallPicsAsked.add(this.wallPicKey(t,i));try{let i=await Ui();i.setPlanItems("editor",this._doc.settings.items);for(let o of n){let s=i.furnitureFront({type:o.type,w:o.w,d:o.d,h:o.h,variant:o.variant,lamp:li[o.type]??null},this.wallTurn(t,o),180,this.packs??[],3.2);this.wallPics.set(this.wallPicKey(t,o),s)}}catch{}this._wallPicTick++}}renderWallView(){let t=this._wallView,e=this.floor,n=t?e?.rooms.find(P=>P.id===t.roomId):void 0;if(!t||!e||!n||t.edge>=n.points.length)return b;let i=n.points.length,o=qe(n,t.edge),s=o.length,a=Math.max(e.height,n.ceiling_height??0),l=this._techMode?Ye(o,e,n,1.6).filter(P=>Rt.includes(e.furniture.find(F=>F.id===P.id)?.type??"")):Ye(o,e,n),c=Kn(o,e),d=P=>o.rightward?P:s-P,p=(P,F)=>[Math.min(d(P),d(F)),Math.abs(F-P)],u=P=>a-P,h=this.isAdmin,f=this._wallSel?e.furniture.find(P=>P.id===this._wallSel):void 0,_=f?l.find(P=>P.id===f.id)??(()=>{let P=Xt(f).map(V=>_t(o,V)),F=Vt(e,f);return{kind:"furniture",id:f.id,s0:Math.min(...P.map(V=>V.s)),s1:Math.max(...P.map(V=>V.s)),y0:F,y1:F+f.h,d:Math.min(...P.map(V=>V.d))}})():null,v=!!f&&ke(f),g=this.wallSelection(),w=g.length>1,y=l.filter(P=>g.includes(P.id)),x=y.length?{s0:Math.min(...y.map(P=>P.s0)),s1:Math.max(...y.map(P=>P.s1)),y0:Math.min(...y.map(P=>P.y0)),y1:Math.max(...y.map(P=>P.y1))}:null,M=P=>this.m(P,2),I=P=>{let F=P.currentTarget.closest("svg"),V=F.createSVGPoint();return V.x=P.clientX,V.y=P.clientY,V.matrixTransform(F.getScreenCTM().inverse())},$=P=>[0,s,...l.filter(F=>!P.includes(F.id)).flatMap(F=>[F.s0,F.s1]),...c.flatMap(F=>[F.s0,F.s1])],A=(P,F)=>{if(!h)return;if(Z&&this._runMode){this.techPress=Z.pt(P),this.runDown(P,Z);return}if(P.stopPropagation(),this._runSel=null,P.shiftKey||this._multiMode){this.wallToggle(F);return}(!this.wallSelection().includes(F)||this._wallSingle)&&this.wallChoose([F]);let V=this.wallSelection(),N=I(P);P.currentTarget.closest("svg").setPointerCapture(P.pointerId);let Q=l.filter(et=>V.includes(et.id));if(V.length>1&&V.some(et=>this.isFixedItem("furniture",et)))return;if(V.length>1&&Q.length){let et=Math.min(...Q.map(rt=>rt.s0));this.wallDrag={id:F,ids:V,w:Math.max(...Q.map(rt=>rt.s1))-et,x:N.x,y:N.y,base:this._doc,s0:et,y0:0,lift:Q.every(rt=>{let It=e.furniture.find(pe=>pe.id===rt.id);return!!It&&ke(It)}),moved:!1};return}let ct=l.find(et=>et.id===F),it=e.furniture.find(et=>et.id===F);this.wallDrag={id:F,x:N.x,y:N.y,base:this._doc,s0:ct.s0,y0:ct.y0,lift:!!it&&ke(it),moved:!1}},H=P=>{if(!h||this._runMode)return;let F=I(P);if(P.shiftKey||this._multiMode){P.currentTarget.closest("svg").setPointerCapture(P.pointerId),this._wallFrame={x0:F.x,y0:F.y,x1:F.x,y1:F.y};return}this._wallSel=null,this._wallMulti=[],this._wallSingle=!1;let V=o.rightward?F.x:s-F.x;this._wallGap=V>=0&&V<=s&&F.y>=0&&F.y<=a?this.wallGapAt(o,e,n,V,a-F.y):null},E=P=>{let F=this.wallResize;if(F){let At=I(P);F.moved=!0;let zn=$([F.id]).map(jt=>d(jt)),Yi=jt=>{if(jt=Math.round(jt*100)/100,!P.altKey){for(let we of zn)if(Math.abs(jt-we)<.04)return we}return jt};if(F.side==="l"||F.side==="r"){let jt=F.side==="l"?Math.min(Yi(At.x),F.x1-.1):F.x0,we=F.side==="r"?Math.max(Yi(At.x),F.x0+.1):F.x1,[On,$s]=o.rightward?[jt,we]:[s-we,s-jt];this.resizeOnWall(o,F.id,On,$s,null,null,F.base,!1)}else{let jt=Math.round((a-At.y)*100)/100;F.side==="t"?this.resizeOnWall(o,F.id,null,null,null,Math.max(F.y0+.05,Math.min(a,jt)),F.base,!1):this.resizeOnWall(o,F.id,null,null,Math.max(0,Math.min(F.y1-.05,jt)),null,F.base,!1)}return}let V=this._wallFrame;if(V){let At=I(P);this._wallFrame={...V,x1:At.x,y1:At.y};return}let N=this.wallDrag;if(!N)return;let Q=I(P),ct=Q.x-N.x,it=N.y-Q.y;if(!N.moved&&Math.hypot(ct,it)<.02)return;N.moved=!0;let et=l.find(At=>At.id===N.id),rt=N.ids?N.w??0:et?et.s1-et.s0:0,It=N.s0+(o.rightward?ct:-ct);if(It=Math.round(It*100)/100,!P.altKey)for(let At of $(N.ids??[N.id]))Math.abs(It-At)<.04?It=At:Math.abs(It+rt-At)<.04&&(It=At-rt);if(N.ids){this.moveSetOnWall(o,N.ids,It-N.s0,N.lift?Math.round(it*100)/100:null,N.base,!1);return}let pe=N.lift?Math.round((N.y0+it)*100)/100:null;this.moveOnWall(o,N.id,It-N.s0,pe,N.base,!1)},D=()=>{let P=this.wallResize;if(P){this.wallResize=null,P.moved&&this.pushHistory(P.base);return}let F=this._wallFrame;if(F){this._wallFrame=null;let[N,Q]=[Math.min(F.x0,F.x1),Math.max(F.x0,F.x1)],[ct,it]=[Math.min(F.y0,F.y1),Math.max(F.y0,F.y1)],et=l.filter(rt=>{let[It,pe]=p(rt.s0,rt.s1),At=It+pe/2,zn=u((rt.y0+rt.y1)/2);return At>=N&&At<=Q&&zn>=ct&&zn<=it}).map(rt=>rt.id);et.length&&this.wallChoose([...new Set([...this.wallSelection(),...this.withGroups(et)])]);return}let V=this.wallDrag;this.wallDrag=null,V?.moved&&this.pushHistory(V.base)},S=P=>{if(this._runMode&&(P.key==="Escape"||P.key==="Enter")){P.preventDefault(),P.key==="Enter"?this.finishRun("",null):this._runDraft?this._runDraft=null:this._runMode=null;return}if(P.key==="Escape"){this._wallView=null;return}if((P.key==="Delete"||P.key==="Backspace")&&h&&Z&&this._runSel&&!g.length&&!P.target.closest("input, select, textarea")){P.preventDefault();let ct=this._runSel.pipe;this.changePool(Z.pool.id,it=>it.pipes=(it.pipes??[]).filter(et=>et.id!==ct)),this._runSel=null;return}if((P.key==="Delete"||P.key==="Backspace")&&h&&g.length&&!P.target.closest("input, select, textarea")){P.preventDefault(),this.deleteOnWall(g);return}if(!_&&(P.key==="ArrowLeft"||P.key==="ArrowRight")){P.preventDefault(),L(P.key==="ArrowLeft"?O:T);return}if(!_||!h||!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(P.key)||P.target.closest("input, select, textarea"))return;P.preventDefault();let F=P.shiftKey?.1:.01,V=P.key==="ArrowRight"?F:P.key==="ArrowLeft"?-F:0,N=o.rightward?V:-V,Q=P.key==="ArrowUp"?F:P.key==="ArrowDown"?-F:0;if(w)return this.moveSetOnWall(o,g,N,Q||null);this.moveOnWall(o,_.id,N,v&&Q?_.y0+Q:null)},R=w&&x?x:_,C=R?(()=>{let P=R,[F,V]=p(P.s0,P.s1),N=u(P.y0),Q=Math.min(a+.25,u(0)+.25);return z`<g class="fp3d-wv-dims">
            ${F>.03?z`<line x1="0" y1=${Q} x2=${F} y2=${Q} /><text x=${F/2} y=${Q-.05}>${M(F)}</text>`:b}
            ${s-F-V>.03?z`<line x1=${F+V} y1=${Q} x2=${s} y2=${Q} /><text x=${F+V+(s-F-V)/2} y=${Q-.05}>${M(s-F-V)}</text>`:b}
            ${P.y0>.03?z`<line x1=${F+V/2} y1=${N} x2=${F+V/2} y2=${a} /><text x=${F+V/2+.05} y=${(N+a)/2} class="fp3d-wv-up">${M(P.y0)}</text>`:b}
          </g>`})():b,T=(t.edge+(o.rightward?1:-1)+i)%i,O=(t.edge+(o.rightward?-1:1)+i)%i,W=P=>this.t("wall_n",{a:P+1,b:(P+1)%i+1}),L=P=>this.openWallView(n.id,P);this._wallPicTick,this.askWallPics(o,l.map(P=>e.furniture.find(F=>F.id===P.id)).filter(P=>!!P));let U=`${n.id}:${t.edge}`,G=this.wvZoom?.key===U?this.wvZoom:null,j=s+1,Y=a+.9,X=(P,F,V)=>{let N=Math.min(8,Math.max(1,P)),Q=j/N,ct=Y/N;return{k:N,w:Q,h:ct,x0:Math.min(-.5+j-Q,Math.max(-.5,F)),y0:Math.min(-.35+Y-ct,Math.max(-.35,V))}},K=X(G?.k??1,G?.x0??-.5,G?.y0??-.35),st=(P,F,V)=>{let N=X(P,F,V);this.wvZoom=N.k<=1.001?null:{key:U,k:N.k,x0:N.x0,y0:N.y0},this.requestUpdate()},St=(P,F,V)=>{let N=Math.min(8,Math.max(1,V));st(N,P-(P-K.x0)*K.k/N,F-(F-K.y0)*K.k/N)},We=P=>{let F=this.wvPinch,[V,N]=[...this.wvTouch.values()],Q=Math.hypot(V.x-N.x,V.y-N.y),ct=(V.x+N.x)/2,it=(V.y+N.y)/2,et=P.getBoundingClientRect(),rt=j/F.k,It=Y/F.k,pe=Math.min(et.width/rt,et.height/It),At=et.left+(et.width-rt*pe)/2,zn=et.top+(et.height-It*pe)/2,Yi=F.x0+(F.mx-At)/pe,jt=F.y0+(F.my-zn)/pe,we=Math.min(8,Math.max(1,F.k*Q/Math.max(1,F.d))),On=pe*(we/F.k),$s=et.left+(et.width-j/we*On)/2,Du=et.top+(et.height-Y/we*On)/2;st(we,Yi-(ct-$s)/On,jt-(it-Du)/On)};this.wvScale=1/Math.sqrt(K.k);let Ht=Math.max(.09,Math.min(.16,s/40))*this.wvScale,Fn=this.canLayRuns?this.runPool:void 0,Z=this.runCtx3d=Fn?{frame:o,floor:e,room:n,key:`${n.id}|${t.edge}`,L:s,H:a,gap:(Se(e,n.id,o.a,o.b)?this._doc.settings.wall_interior/2:0)+Qa,runs:Vc(o,(Fn.pool?.pipes??[]).filter(P=>P.floor_id===e.id),pt(this._doc,e,Fn)),pool:Fn,pt:P=>{let F=I(P);return{s:o.rightward?F.x:s-F.x,y:a-F.y}}}:null;return m`<div class="fp3d-wv-veil" @click=${P=>ws(P)&&(this._wallView=null)}>
      <div class="fp3d-wv" role="dialog" aria-label=${this.t("wall_view")} tabindex="0" @keydown=${S}>
        <div class="fp3d-wv-head">
          <button class="fp3d-btn" title=${`${this.t("wall_prev")}: ${W(O)}`} @click=${()=>L(O)}>‹</button>
          <b>${this.t("wall_view")} · ${n.name} · ${this.t("wall_n",{a:t.edge+1,b:(t.edge+1)%i+1})} · ${this.m(s,2)}</b>
          <button class="fp3d-btn" title=${`${this.t("wall_next")}: ${W(T)}`} @click=${()=>L(T)}>›</button>
          <span class="fp3d-wv-grow"></span>
          ${h&&this.pipeRules&&this.runPool?m`<button class="fp3d-btn ${this._techMode?"fp3d-primary":""}" title=${this.t("tech_mode_hint")} @click=${()=>{this._techMode?(this._techMode=!1,this._runDraft=null,this._feedKind=null,this._runMode=null):this.enterTech()}}>🛠 ${this.t("tech_mode")}</button>`:b}
          ${Z&&h&&!this._techMode?m`<button class="fp3d-btn ${this._runMode==="draw"?"fp3d-primary":""}" @click=${()=>{this._wallSel=null,this._runSel=null,this._runDraft=null,this._runMode=this._runMode==="draw"?null:"draw"}}>${this.t("wall_run_add")}</button>`:b}
          <div class="fp3d-seg" role="group">
            <button aria-pressed=${this._wallView3d} @click=${()=>this.setWallView3d(!0)}>${this.t("wall_view_3d")}</button>
            <button aria-pressed=${!this._wallView3d} @click=${()=>this.setWallView3d(!1)}>${this.t("wall_view_front")}</button>
          </div>
          <button class="fp3d-btn" title=${this.t("close")} @click=${()=>this._wallView=null}>✕</button>
        </div>
        <div class="fp3d-wv-body">
        ${this.renderWallKit(o,n,Z)}
        <div class="fp3d-wv-stage">
          <button class="fp3d-wv-side fp3d-wv-left" title=${`${this.t("wall_prev")}: ${W(O)}`} @click=${()=>L(O)}>‹<small>${W(O)}</small></button>
          <button class="fp3d-wv-side fp3d-wv-right" title=${`${this.t("wall_next")}: ${W(T)}`} @click=${()=>L(T)}>›<small>${W(T)}</small></button>
          ${this._wallView3d?b:m`<div class="fp3d-wv-zoom" title=${this.t("wall_zoom_hint")}>
                <button class="fp3d-btn" aria-label="+" @click=${()=>St(K.x0+K.w/2,K.y0+K.h/2,K.k*1.6)}>＋</button>
                <button class="fp3d-btn" aria-label="−" ?disabled=${K.k<=1.001} @click=${()=>St(K.x0+K.w/2,K.y0+K.h/2,K.k/1.6)}>−</button>
                <button class="fp3d-btn" title=${this.t("wall_zoom_all")} ?disabled=${K.k<=1.001} @click=${()=>st(1,-.5,-.35)}>⤢</button>
                ${K.k>1.001?m`<button class="fp3d-btn" aria-label="←" @click=${()=>st(K.k,K.x0-K.w*.3,K.y0)}>←</button>
                      <button class="fp3d-btn" aria-label="→" @click=${()=>st(K.k,K.x0+K.w*.3,K.y0)}>→</button>
                      <button class="fp3d-btn" aria-label="↑" @click=${()=>st(K.k,K.x0,K.y0-K.h*.3)}>↑</button>
                      <button class="fp3d-btn" aria-label="↓" @click=${()=>st(K.k,K.x0,K.y0+K.h*.3)}>↓</button>`:b}
              </div>`}
        ${this._wallView3d?m`<fp3d-view3d
              .walkable=${!1}
              class="fp3d-wv-3d"
              ${pr(P=>P&&this.setupWall3d(P,n,t.edge))}
              .hass=${this.hass}
              .building=${this._techMode?this.techDoc3d():this._doc3d}
              .floorId=${this._floorId}
              .roomId=${null}
              .wallMode=${"auto"}
              .explode=${!1}
              .markerMode=${"none"}
              .heatMode=${"none"}
              .theme=${this._style3d}
              .packs=${this.packs}
              .showEnergy=${!1}
              .holograms=${!1}
              .flows=${!1}
              ?furnish=${h}
              .furnishTypes=${null}
              .selectedFurniture=${this._wallSel}
              .selectedSet=${g}
              .quality=${"auto"}
              .floorThumbs=${!1}
              .roomLabels=${!1}
              .floorStack=${"single"}
              .panelOpen=${!1}
              .alerts=${!1}
              .scenes=${!1}
              .central=${!1}
              @furniture-select=${P=>{let F=P.detail.id;F&&(this.shiftHeld||this._multiMode)?this.wallToggle(F):F?!this.wallSelection().includes(F)||this._wallSingle?this.wallChoose([F]):this._wallSel=F:this.wallChoose([])}}
              @furniture-move=${this.onFurnitureMoved3d}
            ></fp3d-view3d>
            <div class="fp3d-wv-lift" hidden title=${this.t("wall_view_lift")} @pointerdown=${P=>this.liftDown(P)} @pointermove=${P=>this.liftMove(P)} @pointerup=${()=>this.liftUp()} @pointercancel=${()=>this.liftUp()}>
              <span>↕</span><b></b>
            </div>`:m`<svg
          class="fp3d-wv-svg ${this._runMode?"fp3d-wv-drawing":""} ${this._runMode==="valve"||this._runMode==="sight"?"fp3d-wv-fitmode":""} ${this._runMode==="erase"?"fp3d-wv-fitmode fp3d-wv-erase":""}"
          viewBox="${K.x0} ${K.y0} ${K.w} ${K.h}"
          preserveAspectRatio="xMidYMid meet"
          @wheel=${P=>{P.preventDefault();let F=P.currentTarget,V=F.createSVGPoint();V.x=P.clientX,V.y=P.clientY;let N=V.matrixTransform(F.getScreenCTM().inverse());St(N.x,N.y,K.k*Math.exp(-P.deltaY*.0015))}}
          @pointerdown=${P=>{if(P.pointerType==="touch"){if(this.wvTouch.set(P.pointerId,{x:P.clientX,y:P.clientY}),this.wvTouch.size===2){let[F,V]=[...this.wvTouch.values()];this.wvPinch={d:Math.hypot(F.x-V.x,F.y-V.y),mx:(F.x+V.x)/2,my:(F.y+V.y)/2,k:K.k,x0:K.x0,y0:K.y0},this.wvTap=null,this.techPress=null,D(),this.runPointUp(),this.fitDrag=null,this.jointDrag=null;return}if(this.wvPinch)return;if(Z&&this._runMode&&this.isAdmin){P.stopPropagation();let F=Z.pt(P);this.wvTap=F,this.techPress=F;return}}Z&&this._runMode?(this.techPress=Z.pt(P),this.runDown(P,Z)):this._runSel?this._runSel=null:H(P)}}
          @pointermove=${P=>{if(this.wvTouch.has(P.pointerId)&&this.wvTouch.set(P.pointerId,{x:P.clientX,y:P.clientY}),this.wvPinch){this.wvTouch.size===2&&We(P.currentTarget);return}if(E(P),Z&&this.jointDrag)this.jointMove(P,Z);else if(Z&&this.fitDrag)this.fittingMove(P,Z);else if(Z&&this.runDrag)this.runPointMove(P,Z);else if(Z&&this._runMode==="draw"&&this.techPress&&this.isAdmin&&(P.buttons&1||P.pointerType==="touch")){let F=Z.pt(P),V=this.techPress;if(!this._runDraft&&!this.techStroke&&Math.hypot(F.s-V.s,F.y-V.y)>.02&&(this.wvTap=null,this.runAt(Z,V.s,V.y,!1,1,null)),this._runDraft&&!this.wvTap){let N=this.techStroke??=[this.techPress],Q=N[N.length-1];Math.hypot(F.s-Q.s,F.y-Q.y)>.02&&N.push(F),this.runHover=[F.s,F.y],this.requestUpdate()}}else if(Z&&this._runMode==="draw"&&this._runDraft){let F=Z.pt(P);this.runHover=[F.s,F.y],this.requestUpdate()}}}
          @pointerup=${P=>{if(this.wvTouch.delete(P.pointerId),this.wvPinch){this.wvTouch.size||(this.wvPinch=null);return}let F=this.wvTap;this.wvTap=null;let V=this.techStroke;this.techStroke=null;let N=V?V.reduce((it,et,rt)=>rt?it+Math.hypot(et.s-V[rt-1].s,et.y-V[rt-1].y):0,0):0,Q=Z&&this._techMode&&this._runMode==="draw";if(V&&N>.12&&Z&&this._runMode==="draw"&&this._runDraft)this.techPress=null,this.runHover=null,this.endStroke(Z,V,Z.pt(P));else if(Q){let it=this.techPress;if(this.techPress=null,this._runDraft=null,this.runHover=null,it){let et=this.runPick(Z,it.s,it.y,!0);this._runSel=et.pipe?{pipe:et.pipe.id,pt:null}:null}}else F&&Z&&this._runMode&&this.runAt(Z,F.s,F.y,!1,1,null),this.techPress=null;D(),this.runPointUp(),this.fittingUp(Z);let ct=this.jointDrag;this.jointDrag=null,ct?.moved?this.pushHistory(ct.base):ct&&Z&&this.openCard(Z.pool.id,`joint:${ct.id}`)}}
          @pointercancel=${P=>{this.wvTouch.delete(P.pointerId),this.wvTouch.size||(this.wvPinch=null),this.wvTap=null,this.techPress=null,this.techStroke=null,D(),this.runPointUp(),this.fitDrag=null}}
          style="--fs:${Ht}px"
        >
          <rect class="fp3d-wv-wall" x="0" y="0" width=${s} height=${a} />
          ${Array.from({length:Math.floor(a/.5)},(P,F)=>z`<line class="fp3d-wv-grid" x1="0" x2=${s} y1=${u((F+1)*.5)} y2=${u((F+1)*.5)} /><text class="fp3d-wv-scale" x="-0.06" y=${u((F+1)*.5)+.03}>${((F+1)*.5).toFixed(1)}</text>`)}
          ${c.map(P=>{let[F,V]=p(P.s0,P.s1),N=e.openings.find(ct=>ct.id===P.id),Q=N?.type==="window"?this.t("opening_window"):N?.type==="garage"?this.t("opening_garage"):this.t("opening_door");return z`<rect class="fp3d-wv-hole ${N?.type==="window"?"fp3d-wv-window":""}" x=${F} y=${u(P.y1)} width=${V} height=${P.y1-P.y0} />
              ${V>Ht*3.5?z`<text class="fp3d-wv-hole-label" x=${F+V/2} y=${u(P.y1)+Ht*1.3} style="font-size:${Ht*.85}px">${Q}</text>`:b}`})}
          ${l.map(P=>{let[F,V]=p(P.s0,P.s1),N=e.furniture.find(rt=>rt.id===P.id),Q=N.name||Ce(this.hass,N.type),ct=P.y1-P.y0,it=this.wallPics.get(this.wallPicKey(o,N)),et=d(_t(o,[N.x,N.z]).s);return z`<g class="fp3d-wv-item ${it?"fp3d-wv-pic":""} ${P.id===this._wallSel||g.includes(P.id)?"fp3d-wv-sel":""}" @pointerdown=${rt=>A(rt,P.id)} @dblclick=${()=>{if(e.furniture.find(It=>It.id===P.id)?.group&&!this._wallSingle){this.wallChoose([P.id]),this._wallSingle=!0;return}this._wallView=null,this.selectItem("furniture",P.id)}}>
              ${it?z`<image href=${it.url} x=${et+it.x0} y=${u(P.y0+it.y1)} width=${it.x1-it.x0} height=${it.y1-it.y0} preserveAspectRatio="none" />`:b}
              <rect x=${F} y=${u(P.y1)} width=${V} height=${Math.max(.02,ct)}><title>${Q}</title></rect>
              ${!it&&V>Ht*3&&ct>Ht*1.4?z`<text x=${F+V/2} y=${u(P.y1)+Math.min(ct/2,Ht*1.6)+Ht*.35} style="font-size:${Ht}px">${Q}</text>`:b}
            </g>`})}
          ${C}
          ${_&&f&&!w&&h&&!f.locked&&!Hn(f.type)&&l.some(P=>P.id===_.id)?(()=>{let[P,F]=p(_.s0,_.s1),V=u(_.y1),N=u(_.y0),Q=Ht*.75,ct=this.alongAxis(o,f),it=et=>rt=>{rt.stopPropagation(),rt.currentTarget.closest("svg").setPointerCapture(rt.pointerId),this.wallResize={id:_.id,side:et,x0:P,x1:P+F,y0:_.y0,y1:_.y1,base:this._doc,moved:!1}};return z`<g class="fp3d-wv-handles">
                  ${ct?z`<rect class="fp3d-wv-handle fp3d-wv-ew" x=${P-Q/2} y=${(V+N)/2-Q} width=${Q} height=${Q*2} rx=${Q/3} @pointerdown=${it("l")} />
                        <rect class="fp3d-wv-handle fp3d-wv-ew" x=${P+F-Q/2} y=${(V+N)/2-Q} width=${Q} height=${Q*2} rx=${Q/3} @pointerdown=${it("r")} />`:b}
                  <rect class="fp3d-wv-handle fp3d-wv-ns" x=${P+F/2-Q} y=${V-Q/2} width=${Q*2} height=${Q} rx=${Q/3} @pointerdown=${it("t")} />
                  ${_.y0>.05&&ke(f)?z`<rect class="fp3d-wv-handle fp3d-wv-ns" x=${P+F/2-Q} y=${N-Q/2} width=${Q*2} height=${Q} rx=${Q/3} @pointerdown=${it("b")} />`:b}
                  <text class="fp3d-wv-size" x=${P+F/2} y=${V-Q*.9} style="font-size:${Ht*.85}px">${M(_.s1-_.s0)} × ${M(_.y1-_.y0)}</text>
                </g>`})():b}
          ${w&&x?(()=>{let[P,F]=p(x.s0,x.s1),V=!this._wallMulti.length;return z`<g class=${`fp3d-wv-setframe${V?" fp3d-wv-setblock":""}`}><rect x=${P-.03} y=${u(x.y1)-.03} width=${F+.06} height=${x.y1-x.y0+.06} /><text x=${P} y=${u(x.y1)-.07} style="font-size:${Ht*.85}px">${V?`\u25A3 ${this.t("block_title")} \xB7 ${g.length}`:this.t("multi_title",{n:g.length})}</text></g>`})():b}
          ${this._wallGap?(()=>{let P=this._wallGap,[F,V]=p(P.s0,P.s1),N=P.low?Math.min(a,.9):Math.min(a,2.2),Q=P.low?0:1.3;return z`<g class="fp3d-wv-gap"><rect x=${F} y=${u(N)} width=${V} height=${N-Q} /><text x=${F+V/2} y=${u((N+Q)/2)} style="font-size:${Ht}px">${M(V)}</text></g>`})():b}
          ${this._wallFrame?z`<rect class="fp3d-wv-marquee" x=${Math.min(this._wallFrame.x0,this._wallFrame.x1)} y=${Math.min(this._wallFrame.y0,this._wallFrame.y1)} width=${Math.abs(this._wallFrame.x1-this._wallFrame.x0)} height=${Math.abs(this._wallFrame.y1-this._wallFrame.y0)} />`:b}
          <line class="fp3d-wv-floor" x1="-0.3" x2=${s+.3} y1=${a} y2=${a} />
          ${Z?this.renderRuns(Z,d,u):b}
        </svg>`}
        </div>
        </div>
        <div class="fp3d-wv-foot">
          ${Z&&this._techMode&&!this._runDraft&&!this._runSel&&!_&&(this._runMode==="draw"||this._runMode==="feed")?m`<span class="fp3d-muted">${this.t(this._runMode==="feed"?"tech_feed_place":"tech_start")}</span> ${this.renderTechIssues(Z)}`:Z&&(this._runMode||this._runSel&&!_)?this.renderRunFoot(Z):w&&h?this.renderWallSetFoot(o,g,x,p):_&&f?m`<b>${f.name||Ce(this.hass,f.type)}</b>
                ${this.fixButton("furniture",_.id)}
                ${f.group&&h?m`<button class="fp3d-btn" title=${this.t("block_select")} @click=${()=>{this._wallSingle=!1,this.requestUpdate()}}>▣ ${this.t("wv_block_all")}</button>`:b}
                ${Z&&Rt.includes(f.type)?m`<button class="fp3d-btn fp3d-primary" @click=${()=>this.openCard(Z.pool.id,`dev:${f.id}`)}>${this.t("card_open")}</button>`:b}
                ${f.locked&&h?m`<span class="fp3d-muted">${this.t("wall_view_fixed")}</span>`:b}
                ${this.len(this.t("wall_view_left"),Math.round(p(_.s0,_.s1)[0]*1e3)/1e3,P=>{let F=P-p(_.s0,_.s1)[0];this.moveOnWall(o,_.id,o.rightward?F:-F,null)},.01,0)}
                ${this.len(this.t("wall_view_depth"),Math.round(Math.max(0,_.d)*1e3)/1e3,P=>this.moveFromWall(o,_.id,P-_.d),.01,0)}
                ${h&&!f.locked&&!Hn(f.type)&&this.alongAxis(o,f)?this.len(this.t("width"),Math.round((_.s1-_.s0)*1e3)/1e3,P=>{let F=Math.max(.05,P);o.rightward?this.resizeOnWall(o,_.id,_.s0,_.s0+F,null,null):this.resizeOnWall(o,_.id,_.s1-F,_.s1,null,null)},.01,.05):b}
                ${h&&!f.locked&&!Hn(f.type)?this.len(this.t("height_m"),Math.round((_.y1-_.y0)*1e3)/1e3,P=>this.resizeOnWall(o,_.id,null,null,null,_.y0+Math.max(.03,P)),.01,.03):b}
                ${v?this.len(this.t("mount_height"),Math.round(_.y0*1e3)/1e3,P=>this.moveOnWall(o,_.id,0,P),.01,0):m`<span class="fp3d-muted">${this.t("wall_view_floor")}</span>`}
                ${h&&!f.locked?m`<span class="fp3d-wv-turn">
                      <button class="fp3d-btn" title=${this.t("wall_view_turn")} @click=${()=>this.turnOnWall(f.id,f.rotation-45)}>↺ 45°</button>
                      ${this.num(this.t("rotation"),f.rotation,P=>this.turnOnWall(f.id,P),1)}
                      <button class="fp3d-btn" title=${this.t("wall_view_turn")} @click=${()=>this.turnOnWall(f.id,f.rotation+45)}>↻ 45°</button>
                    </span>`:b}
                <button class="fp3d-btn" @click=${()=>{this._wallView=null,this.selectItem("furniture",_.id)}}>${this.t("wall_view_form")}</button>
                ${h?m`<button class="fp3d-btn fp3d-danger" @click=${()=>this.deleteOnWall([_.id])}>${this.t("delete")}</button>`:b}`:m`<span class="fp3d-muted">${this._wallView3d?this.t("wall_view_hint_3d"):l.length?this.t("wall_view_hint"):this.t("wall_view_empty")}</span>`}
          ${h&&!this._techMode?this.renderMultiToggle():b}
        </div>
      </div>
    </div>`}renderWallSetFoot(t,e,n,i){let o=!this._wallMulti.length,s=e.every(l=>this.isFixedItem("furniture",l)),a=!s&&e.some(l=>this.isFixedItem("furniture",l));return m`<b>${o?`\u25A3 ${this.t("block_title")}`:this.t("multi_title",{n:e.length})}</b>
      ${a?m`<span class="fp3d-wv-fixnote">${this.t("block_some_fixed")}</span>`:b}
      ${o?m`<div class="fp3d-seg" role="group">
              <button aria-pressed="true">${this.t("wv_block_all")}</button>
              <button aria-pressed="false" @click=${()=>this._wallSingle=!0}>${this.t("wv_block_one")}</button>
            </div>
            <button class="fp3d-btn" @click=${()=>{let l=this._wallSel;this._wallMulti=e,this.ungroupSelectionOf(e),this._wallSel=l}}>${this.t("block_break")}</button>`:m`<button class="fp3d-btn fp3d-primary" @click=${()=>{this.groupIds(e),this._wallMulti=[]}}>▣ ${this.t("block_make")}</button>`}
      ${n?this.len(this.t("wall_view_left"),Math.round(i(n.s0,n.s1)[0]*1e3)/1e3,l=>{let c=l-i(n.s0,n.s1)[0];this.moveSetOnWall(t,e,t.rightward?c:-c,null)},.01,0):b}
      <button class="fp3d-btn ${a?"fp3d-primary":""}" @click=${()=>{let l=new Set(e),c=!s&&!a;this.change((d,p)=>{for(let u of p.furniture)l.has(u.id)&&(u.locked=c||null)})}}>${s?`\u{1F513} ${this.t("unfix")}`:a?`\u{1F513} ${this.t("unfix_all")}`:`\u{1F512} ${this.t("fix")}`}</button>
      <button class="fp3d-btn fp3d-danger" @click=${()=>this.deleteOnWall(e)}>${this.t("delete")}</button>`}deleteOnWall(t){if(!t.length||!this.isAdmin)return;if(t.length>1){if(!confirm(this.t(t.some(n=>this.isFixedItem("furniture",n))?"block_delete_fixed":"block_delete",{n:t.length})))return}else if(!this.confirmFixedDelete("furniture",t[0]))return;let e=new Set(t);this.change((n,i)=>i.furniture=i.furniture.filter(o=>!e.has(o.id))),this._wallSel=null,this._wallMulti=[],this._wallSingle=!1}groupIds(t){let e=new Set(t),n=q("block");this.change((i,o)=>{for(let s of o.furniture)e.has(s.id)&&(s.group=n)})}ungroupSelectionOf(t){let e=new Set(t);this.change((n,i)=>{for(let o of i.furniture)e.has(o.id)&&(o.group=null)})}addOnWall(t,e,n){let i=this.floor;if(!i||!this.isAdmin)return;this.rememberWallType(t);let o=this._wallGap;if(o)return this.addIntoGap(t,e,n,o);let[s,a,l]=Ct(t),c=[...Ye(e,i,n).map(v=>[v.s0,v.s1]),...Kn(e,i).filter(v=>v.y0<.05).map(v=>[v.s0,v.s1])],d=Math.max(0,e.length/2-s/2);for(let v=.1;v+s<=e.length-.05;v+=.05)if(!c.some(([g,w])=>v<w+.05&&v+s>g-.05)){d=v;break}let p=Se(i,n.id,e.a,e.b)?this._doc.settings.wall_interior/2:0,[u,h]=me(e,d+s/2,p+a/2+.01),f=Math.round((Math.atan2(-e.n[0],e.n[1])*180/Math.PI%360+360)%360),_={id:q("furniture"),type:t,x:k(u),z:k(h),rotation:f,w:s,d:a,h:l,variant:null};this.change((v,g)=>g.furniture.push(_)),this._runSel=null,this._runMode=null,this._wallSel=_.id}addIntoGap(t,e,n,i){let o=this.floor,s=i.s1-i.s0,[a,l,c]=Ct(t);vs.has(t)&&(a>s+.005||s-a<.1)&&(a=Math.round(s*1e3)/1e3);let d=Se(o,n.id,e.a,e.b)?this._doc.settings.wall_interior/2:0,p=i.s0+Math.min(a,s)/2,[u,h]=me(e,p,d+l/2+.01),f=Math.round((Math.atan2(-e.n[0],e.n[1])*180/Math.PI%360+360)%360),_={id:q("furniture"),type:t,x:k(u),z:k(h),rotation:f,w:a,d:l,h:c,variant:null};this.change((v,g)=>g.furniture.push(_)),this._wallGap=null,this._wallSel=_.id,this._wallMulti=[]}rememberWallType(t){try{let e=JSON.parse(localStorage.getItem("homeplan3d.wallRecent")??"[]");localStorage.setItem("homeplan3d.wallRecent",JSON.stringify([t,...e.filter(n=>n!==t)].slice(0,6)))}catch{}}wallRecent(){try{let t=JSON.parse(localStorage.getItem("homeplan3d.wallRecent")??"[]");return Array.isArray(t)?t.filter(e=>typeof e=="string"&&(so.includes(e)||!!lt(e))):[]}catch{return[]}}renderWallFurniture(t,e){let n=this.hass?.language??"en",i=this._wallGap,o=i?i.s1-i.s0:0,s=Lu(this._wallQuery.trim()),a=this._wallCat,l=(this.packs??[]).flatMap(g=>g.items.filter(w=>!w.light&&!w.vehicle&&!w.hole&&w.mount!=="ceiling").map(w=>({type:Te(g.id,w.id),label:$e(w,n),search:`${Object.values(w.name).join(" ")} ${g.name}`,wall:w.mount==="wall"}))),c=g=>this.t(`furn_${g}`),d=[];a==="pack"?d=l:a==="energy"?d=["meter","inverter","home_battery","wallbox"].map(g=>({type:g,label:c(g),search:""})):a?d=(Ya[a]??[]).map(g=>({type:g,label:c(g),search:vt(Za,`furn_${g}`)})):s||i?d=[...Object.values(Ya).flat().filter((g,w,y)=>y.indexOf(g)===w).map(g=>({type:g,label:c(g),search:vt(Za,`furn_${g}`)})),...l]:this.wallRecent().length||(d=Ya.base.map(g=>({type:g,label:c(g),search:""})));let p=s.split(/\s+/).filter(Boolean),u=p.length?d.filter(g=>p.every(w=>Lu(`${g.label} ${g.search} ${g.type.replace(/[_:.]/g," ")}`).includes(w))):d;if(i){let g=(w,y)=>y||Bg.has(w);u=u.filter(w=>g(w.type,w.wall)===!i.low).filter(w=>Ct(w.type)[0]<=o+.01||vs.has(w.type)&&o>=(jg[w.type]??.2)).sort((w,y)=>{let x=M=>vs.has(M)?1:Math.min(1,Ct(M)[0]/o);return x(y.type)-x(w.type)||Number(w.type.startsWith("pack:"))-Number(y.type.startsWith("pack:"))})}let h=!a&&!s&&!i?this.wallRecent():[],f=[["base","\u25AD"],["hang","\u2594"],["tall","\u25AF"],["living","\u{1F6CB}"],["light","\u{1F4A1}"],["switches","\u{1F50C}"],...(this.packs??[]).some(g=>g.items.length)?[["pack","\u{1F9E9}"]]:[],...kt("energy_pro")?[["energy","\u26A1"]]:[]],_=[...h,...u.slice(0,40).map(g=>g.type)];this.askKitPics(_),this._wallPicTick;let v=(g,w)=>{let y=Ct(g)[0],x=i&&vs.has(g)&&(y>o+.005||o-y<.1),M=this.kitPics.get(g);return m`<button class="fp3d-wv-tile" title=${w} @click=${()=>this.addOnWall(g,t,e)}>
        <span class="fp3d-wv-tile-pic">${M?m`<img src=${M} alt="" />`:m`<i></i>`}</span>
        <span class="fp3d-wv-tile-name">${w}</span>
        <small class=${x?"fp3d-wv-fit":""}>${x?`\u2194 ${this.m(o,2)}`:this.m(y,2)}</small>
      </button>`};return m`<aside class="fp3d-wv-kit">
      <h4>${this.t("wv_kit_title")}</h4>
      <div class="fp3d-wv-cats">
        ${f.map(([g,w])=>m`<button class="fp3d-wv-cat ${a===g?"fp3d-on":""}" title=${this.t(`wv_cat_${g}`)} @click=${()=>this._wallCat=a===g?null:g}><span>${w}</span>${this.t(`wv_cat_${g}`)}</button>`)}
      </div>
      <input class="fp3d-search" type="search" placeholder=${this.t("furniture_search")} .value=${this._wallQuery} @input=${g=>this._wallQuery=g.target.value} />
      ${i?m`<p class="fp3d-sub fp3d-wv-gapnote">${this.t("wv_gap",{w:this.m(o,2)})} <button class="fp3d-link" @click=${()=>this._wallGap=null}>✕</button></p>`:!a&&!s?m`<p class="fp3d-sub">${this.t("wv_gap_hint")}</p>`:b}
      ${a?m`<h4>${this.t(`wv_cat_${a}`)}</h4>`:b}
      ${h.length?m`<h4>${this.t("wv_recent")}</h4><div class="fp3d-wv-tiles">${h.map(g=>v(g,lt(g)?$e(lt(g),n):c(g)))}</div>`:b}
      ${(a||s||i)&&!u.length?m`<p class="fp3d-sub">${this.t(i?"wv_none_fits":"furniture_search_none")}</p>`:b}
      <div class="fp3d-wv-tiles">${u.slice(0,40).map(g=>v(g.type,g.label))}</div>
    </aside>`}async askKitPics(t){let e=t.filter(n=>!this.kitPicsAsked.has(n));if(e.length){for(let n of e)this.kitPicsAsked.add(n);try{let n=await Ui();for(let i of e){let[o,s,a]=Ct(i);this.kitPics.set(i,n.furniturePreview({type:i,w:o,d:s,h:a,variant:null,lamp:li[i]??null},120,this.packs??[]))}}catch{}this._wallPicTick++}}renderWallKit(t,e,n){let i=!!n,o=kt("energy_pro");if(!i)return this.isAdmin?this.renderWallFurniture(t,e):b;if(this._techMode&&n)return this.renderTechKit(t,e,n);if(!this.isAdmin||!i&&!o)return b;let s=l=>m`<button class="fp3d-btn" @click=${()=>this.addOnWall(l,t,e)}>+ ${this.t(`furn_${l}`)}</button>`,a=(l,c)=>m`<button class="fp3d-btn ${this._runMode===l?"fp3d-primary":""}" title=${this.t("wall_run_fit")} @click=${()=>this.kitFitting(n,l)}>+ ${this.t(c)}</button>`;return m`<aside class="fp3d-wv-kit">
      ${i?m`<h4>${this.t("wall_kit_pool")}</h4>
            ${["pool_pump","pool_filter","pool_heat_pump","pool_dosing"].map(s)} ${a("valve","wall_run_valve")} ${a("sight","wall_run_sight")}
            ${["hole_wall","hole_floor","tee","y"].map(l=>m`<button class="fp3d-btn ${this._runMode===l?"fp3d-primary":""}" title=${this.t("wall_run_place")} @click=${()=>{this._runDraft=null,this._runMode=this._runMode===l?null:l}}>+ ${this.t(`wall_kit_${l}`)}</button>`)}`:b}
      ${o?m`<h4>${this.t("wall_kit_energy")}</h4>${["meter","inverter","home_battery","wallbox"].map(s)}`:b}
    </aside>`}get runPool(){return this.poolArea??this.floor?.outdoor.find(t=>t.type==="pool"&&t.points.length>=3)}get canLayRuns(){return this._techMode&&!!this.runPool}runFrame(t){let[e,n]=t.split("|"),i=this.floor?.rooms.find(o=>o.id===e);return i&&Number(n)<i.points.length?qe(i,Number(n)):null}docWithDraft(){let t=this._runDraft;if(!t||!this._wallView)return this._doc;let e=[...t.from||!t.anchor?[]:[t.anchor],...t.pts];if(!e.length)return this._doc;let n=structuredClone(this._doc),i=n.floors.find(a=>a.outdoor.some(l=>l.id===t.pool)),o=i?.outdoor.find(a=>a.id===t.pool);if(!i||!o)return this._doc;o.pool??={};let s={id:"__draft",from:t.from,to:"",floor_id:i.id,points:e.map(a=>[a[0],a[2]]),heights:e.map(a=>a[1])};return o.pool.pipes=[...o.pool.pipes??[],s],n}runLast(t,e){if(t.pts.length)return t.pts[t.pts.length-1];if(t.fromT)return t.fromT;let n=pt(this._doc,e.floor,e.pool);if(t.extend){let o=e.pool.pool?.pipes?.find(a=>a.id===t.extend.pipe),s=o?se(o,n):[];return(t.extend.end==="to"?s[s.length-1]:s[0])??null}let i=n(t.from);return i?[i.x,i.y,i.z]:null}runPick(t,e,n,i=!1){if(!i){for(let l of t.runs)for(let c of l.ends)if(Math.hypot(c.s-e,c.y-n)<.12)return{end:{pipe:l.id,end:c.end}}}let o=pt(this._doc,t.floor,t.pool),s=null,a=[...t.floor.furniture.filter(l=>Rt.includes(l.type)).flatMap(l=>Qe(l.type).length?Qe(l.type).map(c=>`dev:${l.id}:${c}`):[`dev:${l.id}`]),...(t.pool.pool?.joints??[]).map(l=>l.kind==="wall"||l.kind==="floor"?`joint:${l.id}:inside`:`joint:${l.id}`)];for(let l of i?[]:a){let c=o(l);if(!c)continue;let d=_t(t.frame,[c.x,c.z]);if(d.d<-.3||d.d>1.6)continue;let p=Math.hypot(d.s-e,c.y-n);p<.12&&(!s||p<s.d)&&(s={node:l,d:p})}if(s)return{node:s.node};if(this._techMode&&!i){let l=t.floor.furniture.find(c=>{if(!Rt.includes(c.type)||c.type==="pool_valve")return!1;let d=Xt(c).map(u=>_t(t.frame,u));if(Math.min(...d.map(u=>u.d))>1.6||Math.max(...d.map(u=>u.d))<-.3)return!1;let p=Vt(t.floor,c);return Math.min(...d.map(u=>u.s))-.03<=e&&e<=Math.max(...d.map(u=>u.s))+.03&&p-.03<=n&&n<=p+c.h+.03});if(l)return{node:`dev:${l.id}`}}for(let l of t.runs)for(let c of l.pieces){let[d,p]=[c.s1-c.s0,c.y1-c.y0],u=d*d+p*p,h=u>0?Math.max(0,Math.min(1,((e-c.s0)*d+(n-c.y0)*p)/u)):0,[f,_]=[c.s0+d*h,c.y0+p*h];if(Math.hypot(f-e,_-n)<(i?.24:.07))return{pipe:{id:l.id,p:ge(t.frame,f,_,c.d0+(c.d1-c.d0)*h)}}}return{}}eraseAt(t,e,n){let i=(l,c,d)=>Math.hypot(l-e,c-n)<d;for(let l of t.runs)for(let c of l.fittings)if(i(c.s,c.y,.1*Math.max(1,this.wvScale))){this.changePool(t.pool.id,d=>{let p=d.pipes?.find(u=>u.id===l.id);p&&(p.fittings=(p.fittings??[]).filter(u=>u.id!==c.id))});return}let o=pt(this._doc,t.floor,t.pool),s=(t.pool.pool?.joints??[]).find(l=>{let c=l.kind==="wall"||l.kind==="floor"?`joint:${l.id}:inside`:`joint:${l.id}`,d=o(c);if(!d)return!1;let p=_t(t.frame,[d.x,d.z]);return p.d>-.3&&p.d<1.6&&i(p.s,d.y,.1)});if(s){let l=`joint:${s.id}`;this.changePool(t.pool.id,c=>{c.joints=(c.joints??[]).filter(d=>d.id!==s.id),c.pipes=(c.pipes??[]).filter(d=>_e(d.from)!==l&&_e(d.to)!==l)}),this._runSel=null;return}let a=this.runPick(t,e,n,!0);if(a.pipe){let l=a.pipe.id;this.changePool(t.pool.id,c=>c.pipes=(c.pipes??[]).filter(d=>d.id!==l)),this._runSel=null}}runDown(t,e){if(!this._runMode||!this.isAdmin||(t.stopPropagation(),this._techAsk=null,this._techMode&&this._runMode==="draw"))return;let{s:n,y:i}=e.pt(t);this.runAt(e,n,i,t.altKey,t.detail,null)}runDown3d(t){let e=this.runCtx3d;if(!this._runMode||!e||t.button!==0||!this.isAdmin||!this._wallView3d)return;let n=this.wall3dEl?.viewer;if(!n)return;t.stopPropagation(),t.preventDefault();let i=n.renderer.domElement.getBoundingClientRect(),[o,s]=[t.clientX-i.left,t.clientY-i.top],a=n.furnitureIdAt(o,s),l=a?e.floor.furniture.find(w=>w.id===a&&Rt.includes(w.type)):void 0,c=n.pointerRay(o,s),d=me(e.frame,0,e.gap),p=e.frame.n,u=c.d[0]*p[0]+c.d[2]*p[1];if(Math.abs(u)<1e-6)return;let h=((d[0]-c.o[0])*p[0]+(d[1]-c.o[2])*p[1])/u;if(h<=0&&!l)return;let f=[c.o[0]+c.d[0]*h,c.o[1]+c.d[1]*h,c.o[2]+c.d[2]*h],_=e.floor.elevation+(n.floorMap.get(e.floor.id)?.y??0),v=pt(this._doc,e.floor,e.pool),g=()=>{let w=Qe(l.type);if(!w.length)return`dev:${l.id}`;let y=x=>{let M=v(x),I=[M.x-c.o[0],M.y+_-c.o[1],M.z-c.o[2]],$=I[0]*c.d[0]+I[1]*c.d[1]+I[2]*c.d[2];return Math.hypot(I[0]-c.d[0]*$,I[1]-c.d[1]*$,I[2]-c.d[2]*$)};return w.map(x=>`dev:${l.id}:${x}`).sort((x,M)=>y(x)-y(M))[0]};this.runAt(e,_t(e.frame,[f[0],f[2]]).s,f[1]-_,t.altKey,t.detail,l&&this._runMode==="draw"?g():null)}runAt(t,e,n,i,o,s){let a=this._runMode;if(!a)return;if(a==="tee"&&this._techMode){let d=this.runPick(t,e,n,!0);d.pipe&&this.teeOnPipe(t,d.pipe.id,d.pipe.p);return}if(a==="hole_wall"||a==="hole_floor"||a==="tee"||a==="y")return this.placeJoint(t,a,e,n);if(a==="feed")return this.placeFeed(t,e,n);if(a==="erase")return this.eraseAt(t,e,n);let l=s?{node:s}:this.runPick(t,e,n,a!=="draw");if(a!=="draw"){if(!l.pipe&&this._techMode)return;l.pipe&&this.addFitting(t,l.pipe.id,l.pipe.p,a),this._runMode=this._techMode?"draw":null,this._techMode&&(this._runSel=null);return}let c=this._runDraft;if(c&&this._techMode&&!this.techStroke&&((c.pts.length>=2||(c.extend||c.fromT||c.from)&&c.pts.length)&&this.finishRun("",null),this._runDraft=null,c=null),!c){let d={pool:t.pool.id,from:"",fromT:null,extend:null,pts:[],anchor:null,wall:t.key,d:t.gap},p;l.end?p={...d,extend:l.end}:l.node?p={...d,from:l.node}:l.pipe?p={...d,fromT:l.pipe.p}:p={...d,pts:[ge(t.frame,Math.round(e*20)/20,Math.round(n*20)/20,t.gap)]},this._runDraft={...p,anchor:this.runLast({...p,pts:[]},t)};return}if(o>=2)return void this.finishRun("",null);if(l.node&&l.node!==c.from)return void this.finishRun(l.node,null);if(l.pipe)return void this.finishRun("",l.pipe.p);this._runDraft={...c,pts:[...c.pts,...this.runStep(c,t,e,n,i)],wall:t.key,d:t.gap}}runStep(t,e,n,i,o){let s=Math.round(n*20)/20,a=Math.round(i*20)/20,l=[],c=this.runLast(t,e);if(c&&t.wall!==e.key){let d=this.runFrame(t.wall),p=d&&Hc(d,t.d,e.frame,e.gap);p&&(c=[k(p[0]),c[1],k(p[1])],l.push(c))}if(c&&!o){let d=_t(e.frame,[c[0],c[2]]);d.d>-.35&&d.d<.6&&(Math.abs(s-d.s)<Math.abs(a-c[1])?s=d.s:a=c[1])}return l.push(ge(e.frame,s,a,e.gap)),l.map(d=>[k(d[0]),k(d[1]),k(d[2])])}finishRun(t,e,n=[],i){let o=this._runDraft,s=this.floor,a=this.pipeRules;if(this._runDraft=null,!o||!s||!a)return null;let l=[...o.pts,...n],c=this._techMode?this.runFrame(o.wall):null,d=this._techMode?this.floor?.outdoor.find(u=>u.id===o.pool):void 0;if(c&&d&&!n.length&&(t||e)){let u=l.length?l[l.length-1]:(()=>{let f=o.from?pt(this._doc,s,d)(o.from):null;return f?[f.x,f.y,f.z]:o.fromT})(),h=e?{x:e[0],y:e[1],z:e[2]}:pt(this._doc,s,d)(t);if(u&&h){let f=_t(c,[u[0],u[2]]),_=_t(c,[h.x,h.z]);Math.abs(f.s-_.s)>.03&&Math.abs(u[1]-h.y)>.03&&l.push(ge(c,_.s,u[1],o.d))}}if(!l.length&&!e&&(!t||t===o.from)&&!o.fromT)return null;let p=null;return this.changePool(o.pool,(u,h)=>{let f=u.joints??=[],_=u.pipes??=[],v=pt(this._doc,s,h),g=T=>{let O=T.startsWith("joint:")?f.find(W=>`joint:${W.id}`===T):void 0;return O?{x:O.x,z:O.z,y:O.y}:v(T)},w=T=>{let O=null;for(let L of _){let U=Un(se(L,g),T);U&&U.d<.12&&(!O||U.d<O.d)&&(O={pipe:L,d:U.d})}let W=O&&Bo(O.pipe,g,T,q("joint"),q("pipe"));return!O||!W?"":(f.push(W.joint),_.splice(_.indexOf(O.pipe),1,W.first,W.second),`joint:${W.joint.id}:out2`)},y=(T,O=[])=>{let{kind:W,id:L,port:U}=dt(T),G=W==="joint"&&!U?f.find(X=>X.id===L):void 0;if(!G||!G.kind)return T;if(G.kind==="wall"||G.kind==="floor")return`joint:${L}:inside`;let j=new Set([..._.flatMap(X=>[X.from,X.to]),...O]),Y=Gn(G.kind).find(X=>!j.has(`joint:${L}:${X}`));return Y?`joint:${L}:${Y}`:T},x=o.fromT?w(o.fromT):y(o.from),M=e?w(e):y(t,[x]),I=s.furniture.filter(T=>Rt.includes(T.type)).map(T=>({id:T.id,type:T.type})),$=T=>_.flatMap(O=>[O.from,O.to]).filter(O=>_e(O)===T).map(O=>dt(O).port).filter(O=>!!O),A=T=>{let{kind:O,id:W}=dt(T);return O==="port"?h.pool?.ports?.find(L=>L.id===W)?.kind==="waste":O==="joint"&&/kanal|waste|abwasser|backwash/i.test(f.find(L=>L.id===W)?.name??"")},H=(T,O)=>{let{kind:W,id:L,port:U}=dt(T);if(W!=="dev"||U)return T;let G=s.furniture.find(Y=>Y.id===L)?.type??"",j=a.autoPort(G,O?a.nodeFlow(O,h,I):null,A(O),$(`dev:${L}`));return j?`dev:${L}:${j}`:T};x=H(x,M),M=H(M,x);let E=l.map(T=>[k(T[0]),k(T[2])]),D=l.map(T=>k(T[1])),S=o.extend,R=S&&_.find(T=>T.id===S.pipe);if(S&&R){Object.assign(R,te(R,g)),S.end==="to"?(R.points=[...R.points,...E],R.heights=[...R.heights??[],...D],R.to=M):(R.points=[...E.reverse(),...R.points],R.heights=[...D.reverse(),...R.heights??[]],R.from=M),i!==void 0&&(R.height=i),p=R.id;return}let C={id:q("pipe"),from:x,to:M,floor_id:s.id,points:E,heights:D,height:i??D[D.length-1]??null};C=a.orientPipe(C,x?a.nodeFlow(x,h,I):null,M?a.nodeFlow(M,h,I):null),_.push(C),p=C.id}),p&&!this._techMode&&(this._runSel={pipe:p,pt:null}),this._runMode=this._techMode?"draw":null,p}teeOnPipe(t,e,n){let i=pt(this._doc,t.floor,t.pool);this.changePool(t.pool.id,o=>{let s=[...o.pipes??[]],a=s.findIndex(c=>c.id===e);if(a<0)return;let l=Bo(s[a],i,n,q("joint"),q("pipe"));l&&(o.joints=[...o.joints??[],l.joint],s.splice(a,1,l.first,l.second),o.pipes=s)}),this._runMode="draw"}placeFeed(t,e,n){let i=this._feedKind;this._feedKind=null,this._runMode="draw",i&&this.feedAt(t,i,e,n)}feedAt(t,e,n,i){let o=this.floor;if(!o)return null;let s=Math.round(n*20)/20,a=i<.25,l=t.gap-Qa,c=Se(t.floor,t.room.id,t.frame.a,t.frame.b)?this._doc.settings.wall_interior:this._doc.settings.wall_exterior,d=this.t(`feed_${e}`),[p,u]=Tn(t.frame,s,a?t.gap:l),h=a?{id:q("joint"),kind:"floor",x:p,z:u,y:0,name:d}:{id:q("joint"),kind:"wall",x:p,z:u,y:Math.round(i*20)/20,nx:k(t.frame.n[0]),nz:k(t.frame.n[1]),depth:k(c),name:d};return this.changePool(t.pool.id,(f,_)=>{f.joints=[...f.joints??[],h];let v=(f.ports??[]).filter(M=>M.kind===e);if(e==="waste"&&!v.length){let M=Je(h,"outside"),I={id:q("port"),kind:"waste",x:k(M.x-t.frame.n[0]*1),z:k(M.z-t.frame.n[1]*1)};f.ports=[...f.ports??[],I],v=[I]}if(!v.length)return;let g=pt(this._doc,o,_),w=M=>{let{kind:I,id:$,port:A}=dt(M),H=I==="joint"?(f.joints??[]).find(D=>D.id===$):void 0;if(H)return Je(H,A);let E=I==="port"?(f.ports??[]).find(D=>D.id===$):void 0;return E?g(M)??{x:E.x,y:.02,z:E.z}:g(M)},y=M=>{let{kind:I,id:$}=dt(M);if(I==="port"){let A=(f.ports??[]).find(H=>H.id===$);return A?Pr(A.kind):null}return null},x=qn({from:`joint:${h.id}:outside`,vias:[],to:v.map(M=>`port:${M.id}`),floorId:o.id},w,f.joints??[],y,M=>q(M));f.joints=[...f.joints??[],...x.joints],f.pipes=[...f.pipes??[],...x.pipes]}),h}endStroke(t,e,n){let i=this._runDraft;if(!i)return;let o=this.runLast(i,t),s=o?_t(t.frame,[o[0],o[2]]):null,a=s&&s.d>-.35&&s.d<.6?{s:s.s,y:o[1]}:e[0],l=Kg([a,...nl(e,.08),n]),c=l.slice(1,-1).map(f=>{let _=ge(t.frame,f.s,f.y,t.gap);return[k(_[0]),k(_[1]),k(_[2])]}),d=this.runPick(t,n.s,n.y);if(this._techAsk=null,d.node&&d.node!==i.from){this.finishRun(d.node,null,c);return}if(d.pipe){this.finishRun("",d.pipe.p,c);return}let p=l[l.length-1],u=ge(t.frame,Math.round(p.s*20)/20,Math.round(p.y*20)/20,t.gap),h=this.finishRun("",null,[...c,[k(u[0]),k(u[1]),k(u[2])]]);h&&(this._techAsk={s:p.s,y:p.y,pipe:h})}answerAsk(t,e){let n=this._techAsk;if(this._techAsk=null,!n)return;if(e==="cancel"){this.changePool(t.pool.id,o=>o.pipes=(o.pipes??[]).filter(s=>s.id!==n.pipe));return}if(!e)return;let i=this.feedAt(t,e,n.s,n.y);i&&this.changePool(t.pool.id,o=>{let s=o.pipes?.find(a=>a.id===n.pipe);s&&(s.to?s.from||(s.from=`joint:${i.id}:inside`):s.to=`joint:${i.id}:inside`)})}renderTechKit(t,e,n){let i=n.pool,o=this.pipeRules;if(!o)return b;let s=d=>m`<button class="fp3d-wv-tile" @click=${()=>this.addOnWall(d,t,e)}>
      <span class="fp3d-wv-tile-pic">${this.kitPics.get(d)?m`<img src=${this.kitPics.get(d)} alt="" />`:m`<i></i>`}</span>
      <span class="fp3d-wv-tile-name">${this.t(`furn_${d}`)}</span>
    </button>`;this.askKitPics(["pool_pump","pool_filter","pool_heat_pump","pool_dosing"]);let a=["skimmer","drain","inlet","waste"].filter(d=>d==="waste"||(i.pool?.ports??[]).some(p=>p.kind===d)),l=(d,p)=>m`<button class="fp3d-btn ${this._runMode===d?"fp3d-primary":""}" title=${this.t("wall_run_fit")} @click=${()=>{this._runDraft=null,this._runMode=this._runMode===d?"draw":d}}>+ ${this.t(p)}</button>`,c=this._techAsk;return m`<aside class="fp3d-wv-kit fp3d-tech-kit">
      ${c?m`<div class="fp3d-tech-ask">
            <b>${this.t("tech_ask")}</b>
            ${["skimmer","drain","inlet","waste"].map(d=>m`<button class="fp3d-btn fp3d-tech-feed" @click=${()=>this.answerAsk(n,d)}><i>${d==="waste"?"\u{1F7E4}":"\u3030"}</i>${this.t(`feed_${d}`)}</button>`)}
            <button class="fp3d-btn" @click=${()=>this.answerAsk(n,null)}>${this.t("tech_ask_loose")}</button>
            <button class="fp3d-btn fp3d-danger" @click=${()=>this.answerAsk(n,"cancel")}>${this.t("delete")}</button>
          </div>`:this.renderTechStep(n)}
      <div class="fp3d-seg fp3d-tech-pen" role="group">
        <button aria-pressed=${this._runMode==="draw"} @click=${()=>{this._runMode="draw",this._runSel=null}}><span>✏</span>${this.t("tech_draw")}</button>
        <button aria-pressed=${this._runMode!=="draw"&&this._runMode!=="feed"&&this._runMode!=="erase"} @click=${()=>{this._runDraft=null,this._runMode=null}}><span>✋</span>${this.t("tech_pick")}</button>
        <button aria-pressed=${this._runMode==="erase"} title=${this.t("tech_erase_hint")} @click=${()=>{this._runDraft=null,this._runSel=null,this._feedKind=null,this._runMode=this._runMode==="erase"?"draw":"erase"}}><span>🧽</span>${this.t("tech_erase")}</button>
      </div>
      <button class="fp3d-btn fp3d-tech-undo" ?disabled=${!this._canUndo} title="Ctrl+Z" @click=${()=>{this._runDraft=null,this.undo()}}>↶ ${this.t("undo")}</button>
      <h4>${this.t("tech_feeds")}</h4>
      ${a.map(d=>{let p=o.feedDone(i,d);return m`<button class="fp3d-btn fp3d-tech-feed ${this._feedKind===d?"fp3d-primary":""} ${p?"fp3d-on":""}" ?disabled=${p} @click=${()=>{this._runDraft=null,this._feedKind=this._feedKind===d?null:d,this._runMode=this._feedKind?"feed":"draw"}}><i>${d==="waste"?"\u{1F7E4}":"\u3030"}</i>${this.t(`feed_${d}`)}${p?m`<small>✓</small>`:b}</button>`})}
      ${(i.pool?.ports??[]).some(d=>d.kind!=="waste")?b:m`<p class="fp3d-sub">${this.t("tech_no_ports")}</p>`}
      <h4>${this.t("tech_devices")}</h4>
      <div class="fp3d-wv-tiles">${["pool_pump","pool_filter","pool_heat_pump","pool_dosing"].map(s)}</div>
      <h4>${this.t("tech_fittings")}</h4>
      ${l("valve","wall_run_valve")} ${l("sight","wall_run_sight")}
      <button class="fp3d-btn ${this._runMode==="tee"?"fp3d-primary":""}" title=${this.t("tech_step_tee")} @click=${()=>{this._runDraft=null,this._runMode=this._runMode==="tee"?"draw":"tee"}}>+ ${this.t("joint_add_tee")}</button>
      <p class="fp3d-sub">${this.t("tech_hint")}</p>
    </aside>`}renderTechStep(t){let e=t.pool,n=this.pipeRules;if(!n)return b;let i=e.pool?.ports??[],o=t.floor.furniture.filter(h=>Rt.includes(h.type)),s=(h,f)=>m`<div class="fp3d-tech-step ${h===null?"fp3d-done":""}"><b>${h===null?"\u2713":this.t("tech_step",{n:h})}</b>${f}</div>`;if(this._runMode==="feed")return s(1,this.t("tech_feed_place"));if(this._runMode==="erase")return m`<div class="fp3d-tech-step fp3d-tech-erasing"><b>🧽 ${this.t("tech_erase")}</b>${this.t("tech_erase_hint")}</div>`;if(this._runMode==="valve"||this._runMode==="sight")return s(4,this.t("tech_step_fit"));if(this._runMode==="tee")return s(4,this.t("tech_step_tee"));if(this._runDraft)return s(3,this.t("tech_step_drawing"));if(!i.some(h=>h.kind!=="waste"))return s(1,this.t("tech_no_ports"));let a=["skimmer","drain","inlet"].find(h=>i.some(f=>f.kind===h)&&!n.feedDone(e,h));if(a)return s(1,this.t("tech_step_feed",{name:this.t(`feed_${a}`)}));let l=o.find(h=>h.type==="pool_pump"),c=o.find(h=>h.type==="pool_filter");if(!l||!c)return s(2,this.t("tech_step_devices"));let d=n.issues(e,o.map(h=>({id:h.id,type:h.type}))),p=h=>this.poolNodeLabel(e,h),u=d.find(h=>h.kind==="port");if(u){let{port:h}=dt(u.node),f={suction:this.t("feed_skimmer"),pressure:p(`dev:${c.id}:pump`),pump:p(`dev:${l.id}:pressure`),return:o.some(_=>_.type==="pool_heat_pump")?this.t("furn_pool_heat_pump"):this.t("feed_inlet"),waste:this.t("feed_waste"),in:p(`dev:${c.id}:return`),out:this.t("feed_inlet")};return s(3,this.t("tech_step_line",{a:h?f[h]??"\u2026":"\u2026",b:p(u.node)}))}return d.some(h=>h.kind==="loose")?s(3,this.t("tech_step_loose")):s(null,this.t("tech_ok"))}renderTechIssues(t){let e=t.floor.furniture.filter(a=>Rt.includes(a.type)).map(a=>({id:a.id,type:a.type})),n=this.pipeRules;if(!n)return b;let i=n.issues(t.pool,e);if(!i.length)return m`<span class="fp3d-tech-ok">✓ ${this.t("tech_ok")}</span>`;let o=i.filter(a=>a.kind==="loose").length,s=[...o?[this.t("tech_issue_loose",{n:o})]:[],...i.filter(a=>a.kind==="port").map(a=>this.t("tech_issue_port",{name:this.poolNodeLabel(t.pool,a.node)})),...i.filter(a=>a.kind==="feed").map(a=>this.t("tech_issue_feed",{name:this.t(`feed_${a.node}`)}))];return m`<span class="fp3d-tech-issues">⚠ ${s.slice(0,4).join(" \xB7 ")}${s.length>4?" \u2026":""}</span>`}placeJoint(t,e,n,i){let o=t.gap-Qa,s=Math.round(n*100)/100,a=Math.round(i*100)/100,l=Se(t.floor,t.room.id,t.frame.a,t.frame.b)?this._doc.settings.wall_interior:this._doc.settings.wall_exterior,c;if(e==="hole_wall"){let[d,p]=Tn(t.frame,s,o);c={id:q("joint"),kind:"wall",x:d,z:p,y:Math.max(.05,a),nx:k(t.frame.n[0]),nz:k(t.frame.n[1]),depth:k(l)}}else if(e==="hole_floor"){let[d,p]=Tn(t.frame,s,t.gap);c={id:q("joint"),kind:"floor",x:d,z:p,y:0}}else{let[d,p]=Tn(t.frame,s,t.gap);c={id:q("joint"),kind:e,x:d,z:p,y:a}}this.changePool(t.pool.id,d=>d.joints=[...d.joints??[],c]),this._runMode=null}runOut(t,e){let n=this._runDraft,i=n&&this.runLast(n,t);if(!n||!i)return;if(e==="down")return void this.finishRun("",null,[[i[0],-.3,i[2]]],-.3);let o=_t(t.frame,[i[0],i[2]]),s=Se(t.floor,t.room.id,t.frame.a,t.frame.b)?this._doc.settings.wall_interior:this._doc.settings.wall_exterior,a=ge(t.frame,o.s,i[1],-(s+.15));this.finishRun("",null,[[k(a[0]),i[1],k(a[2])]],i[1])}addFitting(t,e,n,i){let o=pt(this._doc,t.floor,t.pool);this.changePool(t.pool.id,s=>{let a=s.pipes?.find(c=>c.id===e),l=a&&Un(se(a,o),n);!a||!l||(a.fittings=[...a.fittings??[],{id:q("fit"),kind:i,at:k(l.at),...i==="valve"?{open:!0}:{}}])}),this._runSel={pipe:e,pt:null}}runPieceDown(t,e,n,i){if(this._runMode)return;if(t.stopPropagation(),this._wallSel=null,this._runSel?.pipe!==n.id||!this.isAdmin){this._runSel={pipe:n.id,pt:null};return}let{s:o,y:s}=e.pt(t),a=n.pieces.find(h=>h.k===i),l=Math.hypot(a.s1-a.s0,a.y1-a.y0)>0?Math.hypot(o-a.s0,s-a.y0)/Math.hypot(a.s1-a.s0,a.y1-a.y0):0,c=a.d0+(a.d1-a.d0)*Math.min(1,l),d=this._doc,p=pt(d,e.floor,e.pool),u=-1;this.changePool(e.pool.id,h=>{let f=h.pipes?.find(_=>_.id===n.id);f&&(Object.assign(f,te(f,p)),u=Math.max(0,Math.min(f.points.length,i+1-Pi(f,p))),f.points.splice(u,0,Tn(e.frame,o,c)),f.heights.splice(u,0,k(s)))}),!(u<0)&&(this._runSel={pipe:n.id,pt:u},this.runDrag={pipe:n.id,i:u,d:c,base:d,moved:!0},t.currentTarget.closest("svg")?.setPointerCapture(t.pointerId))}runPointDown(t,e,n,i){if(this._runMode||!this.isAdmin)return;t.stopPropagation();let o=pt(this._doc,e.floor,e.pool);if(this.doubleTap(t,`runpt:${n}:${i}`)){this.changePool(e.pool.id,c=>{let d=c.pipes?.find(p=>p.id===n);d&&(Object.assign(d,te(d,o)),d.points.splice(i,1),d.heights.splice(i,1))}),this._runSel={pipe:n,pt:null};return}let s=e.pool.pool?.pipes?.find(c=>c.id===n),l=(s&&te(s,o))?.points[i];l&&(this._runSel={pipe:n,pt:i},this.runDrag={pipe:n,i,d:_t(e.frame,l).d,base:this._doc,moved:!1},t.currentTarget.closest("svg")?.setPointerCapture(t.pointerId))}runPointMove(t,e){let n=this.runDrag;if(!n)return;let{s:i,y:o}=e.pt(t);i=Math.round(i*100)/100,o=Math.round(o*100)/100;let s=pt(n.base,e.floor,e.pool),l=n.base.floors.flatMap(d=>d.outdoor).find(d=>d.id===e.pool.id)?.pool?.pipes?.find(d=>d.id===n.pipe);if(!l)return;let c=te(l,s);if(!t.altKey){let d=se(c,s),p=Pi(c,s);for(let u of[d[n.i+p-1],d[n.i+p+1]]){if(!u)continue;let h=_t(e.frame,[u[0],u[2]]);Math.abs(h.s-i)<.04&&(i=k(h.s)),Math.abs(u[1]-o)<.04&&(o=k(u[1]))}}n.moved=!0,this.change((d,p)=>{let u=p.outdoor.find(h=>h.id===e.pool.id)?.pool?.pipes?.find(h=>h.id===n.pipe);u&&(Object.assign(u,te(u,s)),u.points[n.i]=Tn(e.frame,i,n.d),u.heights[n.i]=o)},n.base,!1)}runPointUp(){let t=this.runDrag;this.runDrag=null,t?.moved&&this.pushHistory(t.base)}fittingDown(t,e,n,i){if(!(this._runMode||!this.isAdmin)){if(t.stopPropagation(),this._runSel={pipe:n,pt:null},this.doubleTap(t,`fitting:${i}`)){this.changePool(e.pool.id,o=>{let s=o.pipes?.find(a=>a.id===n);s?.fittings&&(s.fittings=s.fittings.filter(a=>a.id!==i))});return}this.fitDrag={pipe:n,id:i,base:this._doc,moved:!1,x:t.clientX,y:t.clientY},t.currentTarget.closest("svg")?.setPointerCapture(t.pointerId)}}jointDown(t,e,n){this._runMode||!this.isAdmin||(t.stopPropagation(),this.jointDrag={id:e,d:n,base:this._doc,moved:!1},t.currentTarget.closest("svg")?.setPointerCapture(t.pointerId))}jointMove(t,e){let n=this.jointDrag;if(!n)return;n.moved=!0;let{s:i,y:o}=e.pt(t),s=t.altKey?i:Math.round(i*100)/100,a=t.altKey?o:Math.round(o*100)/100;this.change((l,c)=>{let d=c.outdoor.find(p=>p.id===e.pool.id)?.pool?.joints?.find(p=>p.id===n.id);d&&([d.x,d.z]=Tn(e.frame,s,n.d),d.kind!=="floor"&&(d.y=Math.max(d.kind==="wall"?.05:-1,k(a))))},n.base,!1)}fittingMove(t,e){let n=this.fitDrag;if(!n||!n.moved&&Math.hypot(t.clientX-n.x,t.clientY-n.y)<4)return;n.moved=!0;let{s:i,y:o}=e.pt(t),s=e.runs.find(d=>d.id===n.pipe);if(!s)return;let a=null;for(let d of s.pieces){let[p,u]=[d.s1-d.s0,d.y1-d.y0],h=p*p+u*u,f=h>0?Math.max(0,Math.min(1,((i-d.s0)*p+(o-d.y0)*u)/h)):0,[_,v]=[d.s0+p*f,d.y0+u*f],g=Math.hypot(_-i,v-o);(!a||g<a.d)&&(a={p:ge(e.frame,_,v,d.d0+(d.d1-d.d0)*f),d:g})}if(!a)return;let l=pt(n.base,e.floor,e.pool),c=a.p;this.change((d,p)=>{let u=p.outdoor.find(_=>_.id===e.pool.id)?.pool?.pipes?.find(_=>_.id===n.pipe),h=u?.fittings?.find(_=>_.id===n.id),f=u&&Un(se(u,l),c);h&&f&&(h.at=k(f.at))},n.base,!1)}fittingUp(t){let e=this.fitDrag;if(this.fitDrag=null,!!e){if(e.moved)return this.pushHistory(e.base);t&&this.changePool(t.pool.id,n=>{let i=n.pipes?.find(o=>o.id===e.pipe)?.fittings?.find(o=>o.id===e.id);i?.kind==="valve"&&(i.open=i.open===!1)})}}kitFitting(t,e){this._runDraft=null;let n=t&&this._runSel?t.runs.find(o=>o.id===this._runSel.pipe):void 0;if(!t||!n||!n.pieces.length){this._runMode=this._runMode===e?null:e;return}let i=[...n.pieces].sort((o,s)=>Math.hypot(s.s1-s.s0,s.y1-s.y0)-Math.hypot(o.s1-o.s0,o.y1-o.y0))[0];this.addFitting(t,n.id,ge(t.frame,(i.s0+i.s1)/2,(i.y0+i.y1)/2,(i.d0+i.d1)/2),e),this._runMode=null}renderRuns(t,e,n){let i=this._runSel?.pipe,o=w=>{let y=_t(t.frame,[w[0],w[2]]);return`${e(y.s)},${n(w[1])}`},s=this._runDraft,a=s&&this.runLast(s,t),l=s?[...s.fromT||s.extend||s.from?[this.runLast({...s,pts:[]},t)]:[],...s.pts].filter(w=>!!w):[],c=this.runHover,d=pt(this._doc,t.floor,t.pool),p={pool_pump:"P",pool_filter:"F",pool_heat_pump:"W",pool_dosing:"D",pool_valve:"K"},u=[],h=(w,y,x="",M)=>{let I=d(w),$=I&&_t(t.frame,[I.x,I.z]);if(!(I&&$&&$.d>-.6&&$.d<1.6&&$.s>-.2&&$.s<t.L+.2))return[];let A=u.filter(E=>Math.hypot(E.s-$.s,E.y-I.y)<.3*this.wvScale).length;u.push({s:$.s,y:I.y});let H=A&&this.wvScale>.5?"":y;return[z`<g class="fp3d-wv-node ${x} ${M?"fp3d-wv-joint":""}" transform="translate(${e($.s)} ${n(I.y)}) scale(${this.wvScale})" @pointerdown=${E=>M&&this.jointDown(E,M,$.d)}>
            <circle r="0.05" /><text y=${.11+A*.07}>${H}</text><title>${this.poolNodeLabel(t.pool,w)}</title>
          </g>`]},f=[...t.floor.furniture.flatMap(w=>{if(p[w.type]===void 0)return[];let y=Qe(w.type);return y.length?y.flatMap(x=>h(`dev:${w.id}:${x}`,this.t(`port_${x}`))):h(`dev:${w.id}`,p[w.type])}),...(t.pool.pool?.joints??[]).flatMap(w=>w.kind==="wall"||w.kind==="floor"?h(`joint:${w.id}:inside`,this.jointLabel(t.pool,w.id),"fp3d-wv-hole-mark",w.id):h(`joint:${w.id}`,this.jointLabel(t.pool,w.id),"",w.id))],_=this.pipeRules,v=this._techMode&&_?_.flow({pipes:t.pool.pool?.pipes??[],ports:t.pool.pool?.ports??[],devices:this._doc.floors.flatMap(w=>w.furniture).filter(w=>Rt.includes(w.type)).map(w=>({id:w.id,type:w.type,open:w.valve_open!==!1,valve:w.valve_position??null})),pumpOn:!0,heaterOn:!1,heating:!1}):null,g=w=>{let y=v?.get(w);if(!y?.active||!_)return"";let[x,M,I]=_.waterColor(y).map($=>Math.round($*255));return`stroke: rgb(${x}, ${M}, ${I}); stroke-opacity: 0.95`};return z`<g class="fp3d-wv-runs">
      ${f}
      ${t.runs.map(w=>z`<g class="fp3d-wv-run ${w.id===i?"fp3d-wv-run-sel":""} ${v&&!v.get(w.id)?.active?"fp3d-wv-dry":""}">
          ${w.pieces.map(y=>z`<line class=${y.y0<-.01&&y.y1<-.01?"fp3d-wv-under":""} style=${g(w.id)} x1=${e(y.s0)} y1=${n(y.y0)} x2=${e(y.s1)} y2=${n(y.y1)} @pointerdown=${x=>this.runPieceDown(x,t,w,y.k)} />`)}
          ${w.ends.map(y=>z`<circle class="fp3d-wv-end" cx=${e(y.s)} cy=${n(y.y)} r="0.035" />`)}
          ${w.fittings.map(y=>y.kind==="valve"?z`<g class="fp3d-wv-valve ${y.open?"":"fp3d-wv-shut"}" transform="translate(${e(y.s)} ${n(y.y)}) scale(${this.wvScale})" @pointerdown=${x=>this.fittingDown(x,t,w.id,y.id)}>
                  <circle r="0.05" /><line x1="0" y1="0" x2=${y.open?.11:0} y2=${y.open?0:-.11} />
                </g>`:z`<rect class="fp3d-wv-sight" x=${e(y.s)-.06} y=${n(y.y)-.035} width="0.12" height="0.07" rx="0.02" @pointerdown=${x=>this.fittingDown(x,t,w.id,y.id)} />`)}
          ${w.id===i?w.points.map(y=>z`<circle class="fp3d-wv-runpt ${this._runSel?.pt===y.i?"fp3d-on":""}" cx=${e(y.s)} cy=${n(y.y)} r="0.04" @pointerdown=${x=>this.runPointDown(x,t,w.id,y.i)} />`):b}
        </g>`)}
      ${l.length?z`<polyline class="fp3d-wv-draft" points=${l.map(o).join(" ")} />`:b}
      ${this.techStroke&&this.techStroke.length>1?z`<polyline class="fp3d-wv-draft fp3d-wv-stroke" points=${this.techStroke.map(w=>`${e(w.s)},${n(w.y)}`).join(" ")} />`:b}
      ${a&&c?z`<line class="fp3d-wv-draft fp3d-wv-rubber" x1=${o(a).split(",")[0]} y1=${o(a).split(",")[1]} x2=${e(c[0])} y2=${n(c[1])} />`:b}
    </g>`}renderRunFoot(t){let e=this._runMode,n=this._runDraft;if(e==="hole_wall"||e==="hole_floor"||e==="tee"||e==="y")return m`<span class="fp3d-muted">${this.t("wall_run_place")}</span>
        <button class="fp3d-btn" @click=${()=>this._runMode=null}>${this.t("cancel")}</button>`;if(e==="valve"||e==="sight")return m`<span class="fp3d-muted">${this.t("wall_run_fit")}</span>
        <button class="fp3d-btn" @click=${()=>this._runMode=null}>${this.t("cancel")}</button>`;if(e==="draw")return m`<span class="fp3d-muted">${this.t(n?"wall_run_next":"wall_run_start")}</span>
        ${n?m`<button class="fp3d-btn" @click=${()=>this.runOut(t,"down")}>${this.t("wall_run_down")}</button>
              <button class="fp3d-btn" @click=${()=>this.runOut(t,"through")}>${this.t("wall_run_through")}</button>
              <button class="fp3d-btn fp3d-primary" @click=${()=>this.finishRun("",null)}>${this.t("wall_run_done")}</button>`:b}
        <button class="fp3d-btn" @click=${()=>{this._runDraft=null,this._runMode=null}}>${this.t("cancel")}</button>`;let i=this._runSel,o=i&&t.pool.pool?.pipes?.find(p=>p.id===i.pipe);if(!i||!o)return b;let s=pt(this._doc,t.floor,t.pool),a=te(o,s),l=i.pt,c=this.isAdmin,d=o.to?o.from?null:"from":"to";return m`<b>${this.t("wall_run_pipe")}</b>
      ${l!==null&&a.heights?.[l]!==void 0?this.len(this.t("wall_run_pt"),a.heights[l]??0,p=>this.changePool(t.pool.id,u=>{let h=u.pipes?.find(f=>f.id===o.id);h&&(Object.assign(h,te(h,s)),h.heights[l]=Math.min(10,Math.max(-5,k(p))))}),.01):b}
      ${c?m`<button class="fp3d-btn" @click=${()=>this.kitFitting(t,"valve")}>${this.t("wall_run_valve")}</button>
            <button class="fp3d-btn" @click=${()=>this.kitFitting(t,"sight")}>${this.t("wall_run_sight")}</button>
            ${d?m`<button class="fp3d-btn" @click=${()=>{this._runMode="draw";let p={pool:t.pool.id,from:"",fromT:null,extend:{pipe:o.id,end:d},pts:[],anchor:null,wall:t.key,d:t.gap};this._runDraft={...p,anchor:this.runLast(p,t)}}}>${this.t("wall_run_more")}</button>`:b}
            <button class="fp3d-btn" title=${this.t("pool_pipe_reverse")} @click=${()=>this.changePool(t.pool.id,p=>{let u=p.pipes?.find(h=>h.id===o.id);u&&(Object.assign(u,te(u,s)),[u.from,u.to,u.points,u.heights]=[u.to,u.from,[...u.points].reverse(),[...u.heights??[]].reverse()],u.fittings=u.fittings?.map(h=>({...h,at:k(Math.max(0,Ja(u,s)-h.at))})))})}>⇄</button>
            <button class="fp3d-btn fp3d-danger" @click=${()=>{this.changePool(t.pool.id,p=>p.pipes=(p.pipes??[]).filter(u=>u.id!==o.id)),this._runSel=null}}>${this.t("delete")}</button>`:b}
      <span class="fp3d-muted">${this.t("wall_run_tip")}</span>`}get poolArea(){let t=this.outdoorArea;if(t?.type==="pool")return t;let e=this.floor?.outdoor.filter(n=>n.type==="pool")??[];return e.length===1?e[0]:void 0}poolDown(t,e,n,i){let o=this.floor;if(!o)return!1;let s=this.poolArea,a=e.closest("[data-pool-node]")?.getAttribute("data-pool-node")??null;if(this._jointPlace&&s)return this.isAdmin&&this.placeJointPlan(s,this._jointPlace,n,e.closest("[data-pipe]")?.getAttribute("data-pipe")??null),this._jointPlace=null,!0;if(this._pipeMode){if(!this.isAdmin)return!0;if(!s){let u=o.outdoor.find(h=>h.type==="pool"&&h.points.length>=3&&B(n,h.points));return u&&(this.selectItem("outdoor",u.id),this._tool="pool",this._pipeMode=!0),!0}let p=e.closest("[data-pipe-end]")?.getAttribute("data-pipe-end");if(p&&!this._pipeDraft){let[u,h]=p.split("|"),f=s.pool?.pipes?.find(v=>v.id===u),_=f&&(h==="to"?f.points[f.points.length-1]:f.points[0]);_&&(this._pipeDraft={from:"",points:[],extend:{pipe:u,end:h,at:_}})}else if(a){let u=this._pipeDraft;u?u.extend?(this.extendPipe(s,u.extend,a,u.points),this._pipeDraft=null):a!==u.from&&(this.addPipe(s.id,u.from,a,u.points),this._pipeDraft=null):this._pipeDraft={from:a,points:[]}}else if(this._pipeDraft){let u=this.snap(n,void 0,t.altKey);this._pipeDraft={...this._pipeDraft,points:[...this._pipeDraft.points,[k(u[0]),k(u[1])]]}}return!0}let l=p=>[p.slice(0,p.lastIndexOf(":")),Number(p.slice(p.lastIndexOf(":")+1))];if(s&&this.isAdmin){let p=e.closest("[data-pipe-pt]")?.getAttribute("data-pipe-pt");if(p){let[h,f]=l(p);return this.doubleTap(t,`pipept:${p}`)?this.change((_,v)=>{let g=v.outdoor.find(w=>w.id===s.id)?.pool?.pipes?.find(w=>w.id===h);g?.points.splice(f,1),g?.heights?.splice(f,1)}):this.drag={kind:"pipept",pool:s.id,pipe:h,index:f,base:this._doc,moved:!1},!0}let u=e.closest("[data-pipe-seg]")?.getAttribute("data-pipe-seg");if(u){let[h,f]=l(u),_=this.snap(n,void 0,t.altKey);return this.change((v,g)=>{let w=g.outdoor.find(y=>y.id===s.id)?.pool?.pipes?.find(y=>y.id===h);w?.points.splice(f,0,[k(_[0]),k(_[1])]),w?.heights?.splice(f,0,w.heights[f-1]??w.heights[f]??null)}),this._pipeId=h,this.drag={kind:"pipept",pool:s.id,pipe:h,index:f,base:this._doc,moved:!1},!0}}let c=e.closest("[data-pipe]")?.getAttribute("data-pipe");if(c)return this._pipeId=c,!0;if(a&&s&&this.isAdmin)return a.startsWith("port:")?this.drag={kind:"poolport",pool:s.id,id:a.slice(5),base:this._doc,moved:!1}:a.startsWith("joint:")?this.drag={kind:"pooljoint",pool:s.id,id:dt(a).id,start:n,base:this._doc,moved:!1}:this.drag={kind:"pooldev",id:a.slice(4),start:n,base:this._doc,moved:!1},!0;if(this.isAdmin){let p=e.closest("[data-out-box]")?.getAttribute("data-out-box");if(p){let[h,f]=l(p);return this.drag={kind:"outbox",id:h,corner:f,base:this._doc,moved:!1},!0}let u=e.closest("[data-out-vertex]")?.getAttribute("data-out-vertex");if(u){let[h,f]=l(u);return this.drag={kind:"outvertex",id:h,index:f,base:this._doc,moved:!1},!0}}let d=e.closest("[data-outdoor]")?this.outdoorAt(n)??e.closest("[data-outdoor]").getAttribute("data-outdoor"):null;return d&&o.outdoor.some(p=>p.id===d&&p.type==="pool")?(this.selectItem("outdoor",d),this._pipeId=null,this.isAdmin&&(this.drag={kind:"outdoor",id:d,start:n,startScreen:i,base:this._doc,moved:!1}),!0):(this._pipeId=null,!1)}changePool(t,e){this.change((n,i)=>{let o=i.outdoor.find(s=>s.id===t);o&&(o.pool??={},e(o.pool,o))})}extendPipe(t,e,n,i){let o=this.floor;if(!o)return;let s=pt(this._doc,o,t);n=this.jointEnd(t,n,i[i.length-1]),this.changePool(t.id,a=>{let l=a.pipes?.find(d=>d.id===e.pipe);if(!l)return;Object.assign(l,te(l,s));let c=l.heights??[];if(e.end==="to"){let d=c[c.length-1]??l.height??null;l.points=[...l.points,...i],l.heights=[...c,...i.map(()=>d)],l.to=n}else{let d=Ja(l,s),p=c[0]??l.height??null;l.points=[...[...i].reverse(),...l.points],l.heights=[...i.map(()=>p),...c],l.from=n;let u=Ja(l,s)-d;l.fittings=l.fittings?.map(h=>({...h,at:k(h.at+u)}))}}),this._pipeId=e.pipe}jointEnd(t,e,n,i=[]){let{kind:o,id:s,port:a}=dt(e),l=o==="joint"&&!a?t.pool?.joints?.find(p=>p.id===s):void 0;if(!l)return e;if(l.kind==="wall"||l.kind==="floor"){let p=this._doc.floors.find(_=>_.outdoor.some(v=>v.id===t.id)),u=p&&pt(this._doc,p,t),[h,f]=[u?.(`joint:${s}:inside`),u?.(`joint:${s}:outside`)];return!n||!h||!f?`joint:${s}:inside`:`joint:${s}:${Math.hypot(n[0]-h.x,n[1]-h.z)<=Math.hypot(n[0]-f.x,n[1]-f.z)?"inside":"outside"}`}let c=new Set([...(t.pool?.pipes??[]).flatMap(p=>[p.from,p.to]),...i]),d=Gn(l.kind).find(p=>!c.has(`joint:${s}:${p}`));return d?`joint:${s}:${d}`:e}addPipe(t,e,n,i){let o=this.floor;if(!o)return;let s=o.outdoor.find(l=>l.id===t);s&&(e=this.jointEnd(s,e,i[0]),n=this.jointEnd(s,n,i[i.length-1],[e]));let a={id:q("pipe"),from:e,to:n,floor_id:o.id,points:i};this.changePool(t,l=>l.pipes=[...l.pipes??[],a]),this._pipeId=a.id}addPoolPort(t){let e=this.poolArea;if(!e||!this.isAdmin)return;let n=e.pool?.ports??[],i=e.points.length,o=u=>{let h=e.points[u%i],f=e.points[(u+1)%i];return[(h[0]+f[0])/2,(h[1]+f[1])/2]},[s,a]=Tt(e.points),l=this._doc.floors.flatMap(u=>u.furniture).find(u=>u.type==="pool_filter"||u.type==="pool_pump"),c=n.filter(u=>u.kind==="inlet").length,d=t==="skimmer"?No(e.points,o(0)):t==="inlet"?No(e.points,o(Math.floor(i/2)+c*Math.max(1,Math.floor(i/8)))):t==="drain"?[s,a]:l?[l.x+.8,l.z]:[s,a+3],p={id:q("port"),kind:t,x:k(d[0]),z:k(d[1])};this.changePool(e.id,u=>u.ports=[...n,p])}addPoolDevice(t){let e=this.poolArea;this.addEnergyDevice(t),e&&this.selectItem("outdoor",e.id),this._tool="pool"}deletePoolDevice(t){this.change(e=>{for(let n of e.floors){n.furniture=n.furniture.filter(i=>i.id!==t);for(let i of n.outdoor)i.pool?.pipes&&(i.pool.pipes=i.pool.pipes.filter(o=>o.from!==`dev:${t}`&&o.to!==`dev:${t}`))}})}deletePoolPort(t,e){this.changePool(t,n=>{n.ports=(n.ports??[]).filter(i=>i.id!==e),n.pipes=(n.pipes??[]).filter(i=>i.from!==`port:${e}`&&i.to!==`port:${e}`)})}togglePoolValve(t){let e=this._doc.floors.flatMap(n=>n.furniture).find(n=>n.id===t);!e||e.type!=="pool_valve"||!this.isAdmin||this.change(n=>{let i=n.floors.flatMap(o=>o.furniture).find(o=>o.id===t);i&&(i.valve_open=i.valve_open===!1?null:!1)})}setPoolDevice(t,e){this.change(n=>{let i=n.floors.flatMap(o=>o.furniture).find(o=>o.id===t);i&&Object.assign(i,e)})}portText(t){let{kind:e,port:n}=dt(t),i={in:"A",out1:"B",out2:"C"};return e==="joint"&&n&&i[n]?`${this.t("card_port")} ${i[n]}`:n?this.t(`port_${n}`):""}openCard(t,e){this._card={pool:t,part:e},this._cardJoin=null}partPorts(t,e){let{kind:n,id:i}=dt(e);if(n==="joint"){let o=t.pool?.joints?.find(s=>s.id===i);return o?Gn(o.kind).map(s=>`${e}:${s}`):[]}if(n==="dev"){let o=this._doc.floors.flatMap(a=>a.furniture).find(a=>a.id===i),s=o?Qe(o.type):[];return s.length?s.map(a=>`${e}:${a}`):[e]}return[e]}partStatus(t,e){let n=t.pool?.pipes??[],i=this.partPorts(t,e);return[i.filter(o=>n.some(s=>s.from===o||s.to===o)).length,i.length]}cardConnect(t,e,n,i){let o=this._doc.floors.find(p=>p.outdoor.some(u=>u.id===t.id));if(!o||!n)return;let s=pt(this._doc,o,t),a=t.pool?.ports??[],l=p=>{let{kind:u,id:h,port:f}=dt(p);return u==="port"?Pr(a.find(_=>_.id===h)?.kind??"inlet"):u==="dev"?Cc(f):null},c=this.jointEnd(t,n,void 0,[e]),d=qn({from:e,vias:i,to:[c],floorId:o.id},s,t.pool?.joints??[],l,p=>q(p));this.changePool(t.id,p=>{p.joints=[...p.joints??[],...d.joints],p.pipes=[...p.pipes??[],...d.pipes]}),this._cardJoin=null}cardDisconnect(t,e){this.changePool(t.id,n=>n.pipes=(n.pipes??[]).filter(i=>!e.pipes.includes(i.id)))}cardReroute(t,e){let n=t.pool?.pipes??[],i=n.find(f=>f.id===e.pipes[0]);if(!i||!e.other)return;let o=i.from===e.start,s=[...e.holes.map(f=>({kind:"hole",joint:f.joint,dir:f.dir})),...e.fittings.map(f=>({kind:f}))],a=this._doc.floors.find(f=>f.outdoor.some(_=>_.id===t.id));if(!a)return;let l={...t,pool:{...t.pool,pipes:n.filter(f=>!e.pipes.includes(f.id))}},c=pt(this._doc,a,l),d=o?e.start:e.other,p=o?e.other:e.start,u=o?s:[...e.holes].reverse().map(f=>({kind:"hole",joint:f.joint,dir:f.dir==="in"?"out":"in"})).concat(e.fittings.map(f=>({kind:f}))),h=qn({from:d,vias:u,to:[p],floorId:a.id},c,t.pool?.joints??[],()=>null,f=>q(f));this.changePool(t.id,f=>{f.pipes=[...(f.pipes??[]).filter(_=>!e.pipes.includes(_.id)),...h.pipes]})}renderPartCard(){let t=this._card,e=t?this._doc.floors.flatMap($=>$.outdoor).find($=>$.id===t.pool):void 0;if(!t||!e)return b;let n=this.isAdmin,{kind:i,id:o}=dt(t.part),s=i==="joint"?e.pool?.joints?.find($=>$.id===o):void 0,a=i==="dev"?this._doc.floors.flatMap($=>$.furniture).find($=>$.id===o):void 0,l=i==="port"?e.pool?.ports?.find($=>$.id===o):void 0;if(!s&&!a&&!l)return b;let c=e.pool?.pipes??[],d=e.pool?.joints??[],p=this.partPorts(e,t.part),u=this.poolEnds(e).filter($=>_e($.node)!==t.part&&!$.used),h=d.filter($=>$.kind==="wall"||$.kind==="floor"),f=$=>this.poolNodeLabel(e,$),_=$=>dt($).port?this.portText($):this.t("card_port"),v=$=>$.kind==="hole"?this.t($.dir==="in"?"conn_hole_in":"conn_hole_out",{name:this.jointLabel(e,$.joint)}):this.t($.kind==="valve"?"wall_run_valve":"wall_run_sight"),g=()=>{this._card=null,this._cardJoin=null},w=()=>s?[s.x,s.z]:a?[a.x,a.z]:l?[l.x,l.z]:null,y=p.map($=>{let A=Bc(c,d,$),H=this._cardJoin?.port===$?this._cardJoin:null;return m`<div class="fp3d-pc-row ${A.length?"fp3d-on":""}">
        <b>${_($)}</b>
        <div class="fp3d-pc-conns">
          ${A.map(E=>m`<div class="fp3d-pc-conn">
              <div class="fp3d-pc-chain">
                ${[...E.holes.map(D=>v({kind:"hole",joint:D.joint,dir:D.dir})),...E.fittings.map(D=>v({kind:D}))].map(D=>m`<span class="fp3d-pc-arrow">→</span><span class="fp3d-pc-tile">${D}</span>`)}
                <span class="fp3d-pc-arrow">→</span>
                ${E.other?m`<button class="fp3d-pc-tile fp3d-pc-end" title=${this.t("card_open_other")} @click=${()=>this.openCard(e.id,_e(E.other))}>${f(E.other)}</button>`:m`<span class="fp3d-pc-tile fp3d-muted">${this.t("pool_loose_end")}</span>`}
              </div>
              ${n?m`<span class="fp3d-pc-tools">
                    ${E.other?m`<button class="fp3d-btn" @click=${()=>this.cardReroute(e,E)}>${this.t("card_reroute")}</button>`:b}
                    <button class="fp3d-btn fp3d-danger" @click=${()=>this.cardDisconnect(e,E)}>${this.t("card_disconnect")}</button>
                  </span>`:b}
            </div>`)}
          ${n&&(!A.length||p.length===1)?H?this.renderJoinPicker(e,$,H,u,h,v):m`<button class="fp3d-btn ${A.length?"":"fp3d-pc-open"}" @click=${()=>this._cardJoin={port:$,to:"",vias:[]}}>+ ${this.t("card_connect_with")}</button>`:b}
        </div>
      </div>`}),[x,M]=this.partStatus(e,t.part),I=w();return m`<div class="fp3d-wv-veil fp3d-pc-veil" @click=${$=>ws($)&&g()}>
      <div class="fp3d-pc" role="dialog" tabindex="0" @keydown=${$=>$.key==="Escape"&&g()}>
        <div class="fp3d-wv-head">
          ${s&&n?m`<input
                class="fp3d-pc-name"
                .value=${s.name??""}
                placeholder=${this.jointLabel(e,s.id)}
                title=${this.t("joint_name")}
                @change=${$=>{let A=$.target.value.trim().slice(0,60);this.changePool(e.id,H=>{let E=H.joints?.find(D=>D.id===s.id);E&&(E.name=A||null)})}}
              />`:m`<b class="fp3d-pc-title">${f(t.part)}</b>`}
          <span class="fp3d-muted">${this.t("card_status",{a:x,b:M})}</span>
          <span class="fp3d-wv-grow"></span>
          <button class="fp3d-btn" title=${this.t("close")} @click=${g}>✕</button>
        </div>
        <div class="fp3d-pc-body">
          ${this.renderPartDrawing(e,t.part,p)}
          <div class="fp3d-pc-rows">${y}</div>
        </div>
        <div class="fp3d-wv-foot">
          ${I?m`<button class="fp3d-btn" @click=${()=>{g(),this._wallView=null,this._tool="pool",this.showPoint(I[0],I[1])}}>${this.t("card_show_plan")}</button>`:b}
          ${I&&!l?m`<button class="fp3d-btn" @click=${()=>{g(),this.pickWall(I)}}>▦ ${this.t("card_show_wall")}</button>`:b}
          <span class="fp3d-wv-grow"></span>
          ${n?m`<button class="fp3d-btn fp3d-danger" @click=${()=>{g(),a?this.deletePoolDevice(a.id):l?this.deletePoolPort(e.id,l.id):s&&this.changePool(e.id,$=>{$.joints=($.joints??[]).filter(A=>A.id!==s.id),$.pipes=($.pipes??[]).filter(A=>_e(A.from)!==t.part&&_e(A.to)!==t.part)})}}>${this.t("delete")}</button>`:b}
        </div>
      </div>
    </div>`}renderJoinPicker(t,e,n,i,o,s){let a=u=>{let{kind:h,id:f}=dt(u);if(h==="port")return"pool";if(h==="dev")return"tech";let _=t.pool?.joints?.find(v=>v.id===f);return _?.kind==="wall"||_?.kind==="floor"?"holes":"joints"},l=["pool","tech","joints"].map(u=>({g:u,items:i.filter(h=>a(h.node)===u)})).filter(u=>u.items.length),c=u=>this._cardJoin={...n,...u},d=u=>c({vias:[...n.vias,u]}),p=new Set(n.vias.flatMap(u=>u.kind==="hole"?[u.joint]:[]));return m`<div class="fp3d-pc-join">
      <div class="fp3d-pc-chain">
        <span class="fp3d-pc-tile fp3d-pc-start">${this.poolNodeLabel(t,e)}</span>
        ${n.vias.map((u,h)=>m`<span class="fp3d-pc-arrow">→</span
            ><button class="fp3d-pc-tile fp3d-pc-stop" title=${this.t("delete")} @click=${()=>c({vias:n.vias.filter((f,_)=>_!==h)})}>${s(u)} <i>✕</i></button>`)}
        <span class="fp3d-pc-arrow">→</span>
        ${n.to?m`<button class="fp3d-pc-tile fp3d-pc-end" title=${this.t("delete")} @click=${()=>c({to:""})}>${this.poolNodeLabel(t,n.to)} <i>✕</i></button>`:m`<span class="fp3d-pc-tile fp3d-pc-next">${this.t("card_next")}</span>`}
      </div>
      ${n.to?b:m`<div class="fp3d-pc-steps">
            ${o.some(u=>!p.has(u.id))?m`<div class="fp3d-pc-step">${this.t("card_step_hole")}</div>
                  ${o.filter(u=>!p.has(u.id)).map(u=>m`<div class="fp3d-pc-hole">
                        <span>${this.jointLabel(t,u.id)}</span>
                        <button class="fp3d-pc-pick" @click=${()=>d({kind:"hole",joint:u.id,dir:"in"})}>${this.t("card_hole_in")}</button>
                        <button class="fp3d-pc-pick" @click=${()=>d({kind:"hole",joint:u.id,dir:"out"})}>${this.t("card_hole_out")}</button>
                      </div>`)}`:b}
            <div class="fp3d-pc-step">${this.t("card_step_fit")}</div>
            <div class="fp3d-pc-picks">
              <button class="fp3d-pc-pick" @click=${()=>d({kind:"valve"})}>${this.t("wall_run_valve")}</button>
              <button class="fp3d-pc-pick" @click=${()=>d({kind:"sight"})}>${this.t("wall_run_sight")}</button>
            </div>
            <div class="fp3d-pc-step">${this.t("card_step_end")}</div>
            ${l.map(({g:u,items:h})=>m`<div class="fp3d-pc-group">
                <span class="fp3d-pc-glabel">${this.t(`card_group_${u}`)}</span>
                <div class="fp3d-pc-picks">${h.map(f=>m`<button class="fp3d-pc-pick fp3d-pc-target" @click=${()=>c({to:f.node})}>${f.label}</button>`)}</div>
              </div>`)}
          </div>`}
      <span class="fp3d-pc-tools">
        <button class="fp3d-btn fp3d-primary" ?disabled=${!n.to} @click=${()=>this.cardConnect(t,e,n.to,n.vias)}>✓ ${this.t("card_lay")}</button>
        <button class="fp3d-btn" @click=${()=>this._cardJoin=null}>${this.t("cancel")}</button>
      </span>
    </div>`}renderPartDrawing(t,e,n){let i=t.pool?.pipes??[],o=f=>i.some(_=>_.from===f||_.to===f),{kind:s,id:a}=dt(e),l=s==="joint"?t.pool?.joints?.find(f=>f.id===a):void 0,c=s==="dev"?this._doc.floors.flatMap(f=>f.furniture).find(f=>f.id===a):void 0,d={},p=b,u=l?.kind??(c?c.type:"port");u==="tee"?(Object.assign(d,{in:[20,60],out1:[180,60],out2:[100,130]}),p=z`<path class="fp3d-pc-body-shape" d="M 55 48 H 145 V 72 H 112 V 100 H 88 V 72 H 55 Z" />`):u==="y"?(Object.assign(d,{in:[20,70],out1:[180,25],out2:[180,115]}),p=z`<path class="fp3d-pc-body-shape" d="M 55 58 H 95 L 140 30 L 152 50 L 112 70 L 152 90 L 140 110 L 95 82 H 55 Z" />`):u==="wall"||u==="floor"?(Object.assign(d,{outside:[20,70],inside:[180,70]}),p=z`<rect class="fp3d-pc-wall" x="85" y="10" width="30" height="120" /><rect class="fp3d-pc-body-shape" x="70" y="58" width="60" height="24" rx="4" />
        <text class="fp3d-pc-side" x="40" y="22">${this.t("port_outside")}</text><text class="fp3d-pc-side" x="160" y="22">${this.t("port_inside")}</text>`):u==="pool_pump"?(Object.assign(d,{suction:[20,95],pressure:[110,10]}),p=z`<rect class="fp3d-pc-body-shape" x="50" y="70" width="70" height="50" rx="8" /><circle class="fp3d-pc-body-shape" cx="140" cy="85" r="30" /><rect class="fp3d-pc-body-shape" x="98" y="40" width="24" height="32" />`):u==="pool_filter"?(Object.assign(d,{pump:[20,40],return:[180,40],waste:[100,4]}),p=z`<ellipse class="fp3d-pc-body-shape" cx="100" cy="95" rx="45" ry="40" /><rect class="fp3d-pc-body-shape" x="70" y="28" width="60" height="26" rx="10" />`):u==="pool_heat_pump"?(Object.assign(d,{in:[180,95],out:[180,45]}),p=z`<rect class="fp3d-pc-body-shape" x="30" y="20" width="120" height="100" rx="8" /><circle class="fp3d-pc-fan" cx="80" cy="70" r="32" />`):(d[""]=[180,70],p=z`<circle class="fp3d-pc-body-shape" cx="80" cy="70" r="40" />`);let h=u==="pool_filter"?[100,41]:u==="pool_pump"?[100,85]:[100,70];return m`<svg class="fp3d-pc-draw" viewBox="0 0 200 140">
      ${n.map(f=>{let _=dt(f).port??"",v=d[_]??d[""]??[180,70],g=o(f);return z`<g class="fp3d-pc-stub ${g?"fp3d-on":""}" @click=${()=>this.isAdmin&&!g&&(this._cardJoin={port:f,to:"",vias:[]})}>
          <line x1=${h[0]} y1=${h[1]} x2=${v[0]} y2=${v[1]} />
          <circle cx=${v[0]} cy=${v[1]} r="7" />
          <title>${_?this.portText(f):""}</title>
        </g>`})}
      ${p}
      ${n.map(f=>{let _=dt(f).port,v=d[_??""]??[180,70];return _?z`<text class="fp3d-pc-label" x=${Math.min(162,Math.max(38,v[0]))} y=${v[1]<70?v[1]+20:v[1]-12}>${this.portText(f)}</text>`:b})}
    </svg>`}jointLabel(t,e){let n=t.pool?.joints??[],i=n.find(a=>a.id===e);if(!i)return this.t("pool_loose_end");let o=a=>a==="wall"||a==="floor"?"hole":a??"tee";if(i.name?.trim())return i.name.trim();let s=n.filter(a=>o(a.kind)===o(i.kind));return`${this.t(`joint_${i.kind??"tee"}`,{n:s.indexOf(i)+1})}`}poolEnds(t){let e=t.pool?.pipes??[],n=o=>e.some(s=>s.from===o||s.to===o),i=[];for(let o of t.pool?.ports??[])i.push({node:`port:${o.id}`,label:this.poolNodeLabel(t,`port:${o.id}`),used:!1});for(let o of this._doc.floors.flatMap(s=>s.furniture).filter(s=>Rt.includes(s.type)&&s.type!=="pool_valve")){let s=Qe(o.type);for(let a of s.length?s.map(l=>`dev:${o.id}:${l}`):[`dev:${o.id}`])i.push({node:a,label:this.poolNodeLabel(t,a),used:s.length>0&&n(a)})}for(let o of t.pool?.joints??[])for(let s of Gn(o.kind)){let a=`joint:${o.id}:${s}`;i.push({node:a,label:this.poolNodeLabel(t,a),used:n(a)})}return i}placeJointPlan(t,e,n,i){let o=this.floor;if(!o)return;let s=pt(this._doc,o,t),a=i?t.pool?.pipes?.find(d=>d.id===i):void 0;if(a){let d=se(a,s),p=null;for(let h=1;h<d.length;h++){let[f,_]=[d[h-1],d[h]],[v,g]=[_[0]-f[0],_[2]-f[2]],w=v*v+g*g,y=w>0?Math.max(0,Math.min(1,((n[0]-f[0])*v+(n[1]-f[2])*g)/w)):0,x=[f[0]+v*y,f[1]+(_[1]-f[1])*y,f[2]+g*y],M=Math.hypot(x[0]-n[0],x[2]-n[1]);(!p||M<p.d)&&(p={p:x,d:M})}let u=p&&Bo(a,s,p.p,q("joint"),q("pipe"));if(u){this.changePool(t.id,h=>{h.joints=[...h.joints??[],{...u.joint,kind:e}],h.pipes=(h.pipes??[]).flatMap(f=>f.id===a.id?[{...u.first,to:`joint:${u.joint.id}:in`},{...u.second,from:`joint:${u.joint.id}:out1`}]:[f])});return}}let l=o.rooms.some(d=>d.points.length>=3&&B(n,d.points)),c=this.snap(n);this.changePool(t.id,d=>d.joints=[...d.joints??[],{id:q("joint"),kind:e,x:k(c[0]),z:k(c[1]),y:l?.5:-.3}])}poolNodePos(t,e){if(!e)return null;let n=this._doc.floors.find(o=>o.outdoor.some(s=>s.id===t.id));if(e.startsWith("joint:")||e.split(":").length>2){let o=n&&pt(this._doc,n,t)(e);return o?[o.x,o.z]:null}if(e.startsWith("port:")){let o=t.pool?.ports?.find(s=>s.id===e.slice(5));return o?[o.x,o.z]:null}let i=this._doc.floors.flatMap(o=>o.furniture).find(o=>o.id===e.slice(4));return i?[i.x,i.z]:null}poolNodeLabel(t,e){let{kind:n,id:i,port:o}=dt(e);if(!e)return this.t("pool_loose_end");if(o||n==="joint"){let c=n==="joint"?this.jointLabel(t,i):this.poolNodeLabel(t,`${n}:${i}`);return o?`${c} \xB7 ${this.portText(e)}`:c}if(e.startsWith("port:")){let c=t.pool?.ports??[],d=c.find(u=>u.id===e.slice(5));if(!d)return"?";let p=c.filter(u=>u.kind===d.kind);return`${this.t(`pool_port_${d.kind}`)}${p.length>1?` ${p.indexOf(d)+1}`:""}`}let s=this._doc.floors.flatMap(c=>c.furniture).filter(c=>Rt.includes(c.type)),a=s.find(c=>c.id===e.slice(4));if(!a)return"?";let l=s.filter(c=>c.type===a.type);return`${a.name||this.t(`furn_${a.type}`)}${l.length>1&&!a.name?` ${l.indexOf(a)+1}`:""}`}renderPoolPlan(t){let e=this.poolArea,n=t.furniture.filter(h=>Rt.includes(h.type)),i={pool_pump:"P",pool_filter:"F",pool_heat_pump:"W",pool_dosing:"D",pool_valve:""},o=e?(e.pool?.pipes??[]).filter(h=>h.floor_id===t.id):[],s=o.map(h=>{let f=this.poolNodePos(e,h.from),_=this.poolNodePos(e,h.to);if((!f||!_)&&!h.heights)return b;let v=f?1:0,g=[...f?[f]:[],...h.points,..._?[_]:[]].map(E=>this.toScreen(E));if(g.length<2)return b;let w=h.id===this._pipeId,y=0;for(let E=1;E<g.length-1;E++)Math.hypot(g[E+1][0]-g[E][0],g[E+1][1]-g[E][1])>Math.hypot(g[y+1][0]-g[y][0],g[y+1][1]-g[y][1])&&(y=E);let[x,M]=g[y],[I,$]=g[y+1],A=Math.atan2($-M,I-x)*180/Math.PI,H=g.map(E=>E.join(",")).join(" ");return z`<g data-pipe=${h.id}>
        <polyline class="fp3d-pipe-hit" points=${H} />
        <polyline class="fp3d-pipe ${w?"fp3d-pipe-sel":""}" points=${H} />
        <path class="fp3d-pipe-arrow" d="M -6 -5 L 5 0 L -6 5 Z" transform=${`translate(${(x+I)/2} ${(M+$)/2}) rotate(${A})`} />
        ${w&&this.isAdmin?z`${g.slice(0,-1).map((E,D)=>z`<line class="fp3d-pipe-seg" data-pipe-seg=${`${h.id}:${D+1-v}`} x1=${E[0]} y1=${E[1]} x2=${g[D+1][0]} y2=${g[D+1][1]} />`)}
              ${h.points.map((E,D)=>{let[S,R]=this.toScreen(E);return z`<g class="fp3d-vertex" data-pipe-pt=${`${h.id}:${D}`}><circle cx=${S} cy=${R} r="14" class="fp3d-hit" /><circle cx=${S} cy=${R} r="5" /></g>`})}`:b}
      </g>`}),a=(h,f,_,v,g)=>{let[w,y]=this.toScreen(f);return z`<g class="fp3d-pool-node ${v}" data-pool-node=${h}><title>${g}</title><circle cx=${w} cy=${y} r="16" class="fp3d-hit" /><circle cx=${w} cy=${y} r="10" /><text x=${w} y=${y}>${_}</text></g>`},l=e?(e.pool?.ports??[]).map(h=>a(`port:${h.id}`,[h.x,h.z],{skimmer:"S",drain:"B",inlet:"E",waste:"A"}[h.kind],`fp3d-pool-port-${h.kind}`,this.poolNodeLabel(e,`port:${h.id}`))):[],c=n.map(h=>a(`dev:${h.id}`,[h.x,h.z],h.type==="pool_valve"?h.valve_open===!1?"\u2715":"":i[h.type],`fp3d-pool-dev ${h.type==="pool_valve"&&h.valve_open===!1?"fp3d-pool-closed":""}`,e?this.poolNodeLabel(e,`dev:${h.id}`):h.type)),d=b;if(e&&this._pipeDraft){let h=this._pipeDraft.extend?.at??this.poolNodePos(e,this._pipeDraft.from);if(h){let f=[h,...this._pipeDraft.points,...this._cursor?[this._cursor]:[]].map(_=>this.toScreen(_).join(",")).join(" ");d=z`<polyline class="fp3d-pipe fp3d-pipe-draft" points=${f} />`}}let p=e?(e.pool?.joints??[]).map(h=>a(`joint:${h.id}`,[h.x,h.z],h.kind==="wall"||h.kind==="floor"?"\u25CE":h.kind==="y"?"Y":"T","fp3d-pool-jointnode",this.jointLabel(e,h.id))):[],u=o.flatMap(h=>h.heights&&h.points.length?["from","to"].filter(f=>!h[f]).map(f=>{let[_,v]=this.toScreen(f==="to"?h.points[h.points.length-1]:h.points[0]);return z`<g class="fp3d-pipe-end" data-pipe-end=${`${h.id}|${f}`}><circle cx=${_} cy=${v} r="14" class="fp3d-hit" /><circle cx=${_} cy=${v} r="6" /></g>`}):[]);return z`<g class="fp3d-pool-plan">${s}${d}${p}${u}${l}${c}</g>`}renderPoolPanel(t){let e=t?.outdoor.filter(i=>i.type==="pool")??[],n=this.poolArea;return n?m`${e.length>1?m`<section>
            <div class="fp3d-seg">${e.map((i,o)=>m`<button aria-pressed=${i.id===n.id} @click=${()=>this.selectItem("outdoor",i.id)}>🏊 ${o+1}</button>`)}</div>
          </section>`:b}
      ${this.renderPoolTech(n)} ${this.renderOutdoorForm(n)}`:m`<section>
        <h3>🏊 ${this.t("tool_pool")}</h3>
        <p class="fp3d-sub">${this.t(e.length?"pool_choose":"pool_tool_empty")}</p>
        ${e.length?m`<div class="fp3d-actions">${e.map((i,o)=>m`<button class="fp3d-btn" @click=${()=>this.selectItem("outdoor",i.id)}>🏊 ${this.t("out_pool")} ${e.length>1?o+1:""}</button>`)}</div>`:b}
      </section>`}renderPoolTech(t){if(!this.pipeRules)return b;let e=this.isAdmin,n=t.pool?.ports??[],i=t.pool?.pipes??[],o=this._doc.floors.flatMap(a=>a.furniture).filter(a=>Rt.includes(a.type)),s=i.find(a=>a.id===this._pipeId);return m`<section>
        <button class="fp3d-btn fp3d-primary fp3d-wide" ?disabled=${!e} title=${this.t("tech_open_hint")} @click=${()=>{this.techPick=!0,this._wallPick=!0}}>🛠 ${this.t("tech_open")}</button>
        <p class="fp3d-sub">${this.t("tech_open_hint")}</p>
      </section>
      <section>
        <h3>${this.t("pool_ports")}</h3>
        <div class="fp3d-actions">
          ${["skimmer","drain","inlet","waste"].map(a=>m`<button class="fp3d-btn" ?disabled=${!e} @click=${()=>this.addPoolPort(a)}>+ ${this.t(`pool_port_${a}`)}</button>`)}
        </div>
        ${n.map(a=>m`<div class="fp3d-pool-row">
            <button class="fp3d-link" title=${this.t("card_open")} @click=${()=>this.openCard(t.id,`port:${a.id}`)}>${this.poolNodeLabel(t,`port:${a.id}`)}</button>
            <span class="fp3d-muted">${this.partStatus(t,`port:${a.id}`)[0]?"\u2713":"\u25CB"}</span>
            ${a.kind==="inlet"||a.kind==="skimmer"?m`<label class="fp3d-pool-depth" title=${this.t("pool_port_depth_hint")}
                  >${this.t("pool_port_depth")}
                  <input type="number" step="0.05" min="0" max="3" .value=${String(a.depth??(a.kind==="inlet"?.3:0))} ?disabled=${!e} @change=${l=>{let c=Number(l.target.value.replace(",","."));Number.isFinite(c)&&this.change((d,p)=>{let u=p.outdoor.find(h=>h.id===t.id)?.pool?.ports?.find(h=>h.id===a.id);u&&(u.depth=Math.min(3,Math.max(0,k(c))))})}} />m</label
                >`:b}
            <button class="fp3d-btn fp3d-danger" ?disabled=${!e} title=${this.t("delete")} @click=${()=>this.deletePoolPort(t.id,a.id)}>✕</button>
          </div>`)}
        <p class="fp3d-sub">${this.t("pool_ports_hint")}</p>
      </section>
      <section>
        <h3>${this.t("pool_devices")}</h3>
        <div class="fp3d-actions">
          ${Rt.filter(a=>a!=="pool_valve").map(a=>m`<button class="fp3d-btn" ?disabled=${!e} @click=${()=>this.addPoolDevice(a)}>+ ${this.t(`furn_${a}`)}</button>`)}
          <button class="fp3d-btn ${this._jointPlace==="tee"?"fp3d-primary":""}" ?disabled=${!e} title=${this.t("hint_joint_place")} @click=${()=>this._jointPlace=this._jointPlace==="tee"?null:"tee"}>+ ${this.t("joint_add_tee")}</button>
          <button class="fp3d-btn ${this._jointPlace==="y"?"fp3d-primary":""}" ?disabled=${!e} title=${this.t("hint_joint_place")} @click=${()=>this._jointPlace=this._jointPlace==="y"?null:"y"}>+ ${this.t("joint_add_y")}</button>
        </div>
        ${o.map(a=>m`<div class="fp3d-pool-row">
            <button class="fp3d-link" title=${this.t("card_open")} @click=${()=>this.openCard(t.id,`dev:${a.id}`)}>${this.poolNodeLabel(t,`dev:${a.id}`)}</button>
            <span class="fp3d-ports">${Qe(a.type).map(l=>m`<i class=${i.some(c=>c.from===`dev:${a.id}:${l}`||c.to===`dev:${a.id}:${l}`)?"fp3d-on":""}>${this.t(`port_${l}`)}</i>`)}</span>
            ${a.type==="pool_filter"?m`<select ?disabled=${!e} title=${this.t("pool_valve_type")} @change=${l=>this.setPoolDevice(a.id,{variant:l.target.value==="top6"?null:l.target.value})}>
                    ${Lc.map(l=>m`<option value=${l} ?selected=${(a.variant??"top6")===l}>${this.t(`valve_${l}`)}</option>`)}
                  </select>
                  <select ?disabled=${!e} title=${this.t("pool_valve_position")} @change=${l=>this.setPoolDevice(a.id,{valve_position:l.target.value})}>
                  ${Hl.map(l=>m`<option value=${l} ?selected=${(a.valve_position??"filter")===l}>${this.t(`valve_${l}`)}</option>`)}
                </select>`:a.type==="pool_heat_pump"?m`<select ?disabled=${!e} title=${this.t("hp_ports")} @change=${l=>this.setPoolDevice(a.id,{variant:l.target.value==="right"?null:l.target.value})}>
                    ${["right","left","back"].map(l=>m`<option value=${l} ?selected=${(a.variant??"right")===l}>${this.t("hp_ports")}: ${this.t(`hp_side_${l}`)}</option>`)}
                  </select>`:a.type==="pool_valve"?m`<label class="fp3d-check"
                    ><input type="checkbox" .checked=${a.valve_open!==!1} ?disabled=${!e} @change=${l=>this.setPoolDevice(a.id,{valve_open:l.target.checked?null:!1})} />
                    ${this.t("pool_valve_open")}</label
                  >`:b}
            <button class="fp3d-btn fp3d-danger" ?disabled=${!e} title=${this.t("delete")} @click=${()=>this.deletePoolDevice(a.id)}>✕</button>
          </div>`)}
        ${(t.pool?.joints??[]).map(a=>m`<div class="fp3d-pool-row">
            <button class="fp3d-link" title=${this.t("card_open")} @click=${()=>this.openCard(t.id,`joint:${a.id}`)}>${this.jointLabel(t,a.id)}</button>
            <span class="fp3d-ports">${Gn(a.kind).map(l=>{let c=`joint:${a.id}:${l}`,d=i.some(p=>p.from===c||p.to===c||(a.kind??"tee")!=="wall"&&(a.kind??"tee")!=="floor"&&_e(p.from)===`joint:${a.id}`&&!dt(p.from).port&&l==="in");return m`<i class=${d?"fp3d-on":""} title=${this.portText(c)}>${this.portText(c)}</i>`})}</span>
            <button class="fp3d-btn fp3d-danger" ?disabled=${!e} title=${this.t("delete")} @click=${()=>this.changePool(t.id,l=>{l.joints=(l.joints??[]).filter(c=>c.id!==a.id),l.pipes=(l.pipes??[]).filter(c=>_e(c.from)!==`joint:${a.id}`&&_e(c.to)!==`joint:${a.id}`)})}>✕</button>
          </div>`)}
        <p class="fp3d-sub">${this.t("pool_holes_hint")}</p>
      </section>

      <section>
        <h3>${this.t("pool_pipes")}</h3>
        <div class="fp3d-actions">
          <button class="fp3d-btn ${this._pipeMode?"fp3d-primary":""}" ?disabled=${!e} @click=${()=>(this._pipeMode=!this._pipeMode,this._pipeDraft=null)}>〰 ${this.t("pool_pipe_draw")}</button>
        </div>
        <p class="fp3d-sub">${this.t("pool_pipe_draw_hint")}</p>
        ${i.map(a=>m`<div class="fp3d-pool-row ${a.id===this._pipeId?"fp3d-pool-row-sel":""}">
            <button class="fp3d-link" @click=${()=>this._pipeId=a.id}>${this.poolNodeLabel(t,a.from)} → ${this.poolNodeLabel(t,a.to)}</button>
            <button class="fp3d-btn" ?disabled=${!e} title=${this.t("pool_pipe_reverse")} @click=${()=>this.changePool(t.id,l=>{let c=l.pipes?.find(d=>d.id===a.id);c&&([c.from,c.to,c.points]=[c.to,c.from,[...c.points].reverse()])})}>⇄</button>
            <button class="fp3d-btn fp3d-danger" ?disabled=${!e} title=${this.t("delete")} @click=${()=>this.changePool(t.id,l=>l.pipes=(l.pipes??[]).filter(c=>c.id!==a.id))}>✕</button>
          </div>`)}
        ${s?m`<div class="fp3d-form">
              ${this.len(this.t("pool_pipe_height"),s.height??.3,a=>this.changePool(t.id,l=>{let c=l.pipes?.find(d=>d.id===s.id);c&&(c.height=Math.min(10,Math.max(-5,k(a))))}),.05)}
            </div>`:b}
      </section>`}renderPoolShape(t){let e=this.isAdmin,n=zt(t.points),i=t.pool_shape,o=(l,c,d,p)=>i&&this.updateOutdoor({points:io(i,l,c,d,p)}),s=(n.x0+n.x1)/2,a=(n.z0+n.z1)/2;return m`${i==="round"?m`${this.len(this.t("pool_diameter"),n.x1-n.x0,l=>{let c=Math.max(.5,l)/2;o(s-c,a-c,s+c,a+c)},.01,1)}`:i==="oval"?m`${this.len(this.t("width"),n.x1-n.x0,l=>o(s-Math.max(1,l)/2,n.z0,s+Math.max(1,l)/2,n.z1),.01,1)}
            ${this.len(this.t("depth"),n.z1-n.z0,l=>o(n.x0,a-Math.max(1,l)/2,n.x1,a+Math.max(1,l)/2),.01,1)}`:b}
      <label class="fp3d-check fp3d-wide" title=${this.t("pool_above_hint")}
        ><input type="checkbox" .checked=${!!t.above} ?disabled=${!e} @change=${l=>this.updateOutdoor({above:l.target.checked||void 0})} />
        ${this.t("pool_above")}</label
      >
      ${t.above?this.len(this.t("pool_height"),no(t),l=>this.updateOutdoor({height:Math.min(2.5,Math.max(.4,k(l)))}),.05,.4):b}
      ${this.len(this.t("pool_depth"),zs(t),l=>this.updateOutdoor({depth:Math.min(5,Math.max(.3,k(l)))}),.05,.3)}
      ${t.above?b:this.len(this.t("pool_rim"),t.rim??.06,l=>this.updateOutdoor({rim:Math.min(2,Math.max(-.3,k(l)))}),.01,-.3)}
      <p class="fp3d-sub fp3d-wide">${this.t("pool_depth_hint")}</p>
      ${!t.above&&this.floor&&!Os(this.floor,t)?m`<p class="fp3d-sub fp3d-wide fp3d-warn">${this.t("pool_depth_ground")}</p>`:b}`}get pipeRules(){return Th()}editorHost(){let t=this.hass;return{api:1,stage:2,hass:()=>t,building:()=>this._doc,language:()=>t.language||"en",devices:()=>[],findDevice:()=>null,openings:()=>[],energy:()=>null,consumers:()=>[],canEdit:()=>this.isAdmin,updateBuilding:e=>this.change(n=>e(n)),callService:(e,n,i)=>t.callService(e,n,i),newId:e=>q(e),refresh:()=>{this._moduleFieldMemo=null,this._pagesMemo=null,this.requestUpdate()},plan:Ea,pickSpot:async()=>{let e=this.floor;if(!e)return null;let[n,i]=this.room?Tt(this.room.points):this.toWorld(this._size.w/2,this._size.h/2);return{floorId:e.id,x:k(n),z:k(i)}},select:e=>{let n=this._doc.floors.find(o=>o.furniture.some(s=>s.id===e)),i=n?.furniture.find(o=>o.id===e);!n||!i||(this._settingsDialog=null,this._floorId=n.id,this.selectItem("furniture",e),this.showPoint(i.x,i.z))},openPage:e=>this.pickTopic(`page:${e}`)}}_pagesMemo=null;modulePages(){let t=this.hass;if(!t)return[];let e=this._pagesMemo;if(e&&e.doc===this._doc&&e.entities===t.entities&&e.lang===t.language)return e.pages;let n=Fh(this.editorHost());return this._pagesMemo={doc:this._doc,entities:t.entities,lang:t.language,pages:n},n}_pageStage=null;pageStage(t){if(this._pageStage&&this._pageStage.item===t)return this._pageStage.b;let[e,n,i]=t.size,o=Math.max(e/2+1,i*.7),s=Math.max(n/2+1,i*.7),a=Ls("page","",0);a.rooms=[{id:"page",name:"",area_id:null,points:[[-o,-s],[o,-s],[o,s],[-o,s]],wall_heights:[0,0,0,0]}],a.furniture=[{id:"page",type:`pack:plan:${t.id}`,x:0,z:0,rotation:0,w:e,d:n,h:t.size[2],variant:null}];let l={...this._doc,floors:[a],settings:{...this._doc.settings,items:{[t.id]:t},roof:{...this._doc.settings.roof,type:"none",sections:[]},surroundings:null,terrain:null,start_view:null,pets:null,winter:null}};return this._pageStage={item:t,b:l},l}previewView(t,e,n){return m`<fp3d-view3d
      .walkable=${!1}
      .viewKind=${"preview"}
      .hass=${this.hass}
      .building=${t}
      .floorId=${e}
      .roomId=${null}
      .wallMode=${"auto"}
      .explode=${!1}
      .markerMode=${"none"}
      .heatMode=${"none"}
      .theme=${n}
      .packs=${this.packs}
      .showEnergy=${!1}
      .holograms=${!1}
      .flows=${!1}
      .weather=${!1}
      .petsOn=${!1}
      .ghostOn=${!1}
      .sunFx=${!1}
      .quality=${"auto"}
      .floorThumbs=${!1}
      .roomLabels=${!1}
      .floorStack=${"single"}
      .panelOpen=${!1}
      .alerts=${!1}
      .scenes=${!1}
      .central=${!1}
    ></fp3d-view3d>`}renderModulePage(t){let e=this.modulePages().find(n=>n.id===t);return e?m`<div class="fp3d-style-studio fp3d-workshop">
      ${e.preview?m`<div class="fp3d-style-preview">
            ${this.previewView(this.pageStage(e.preview),"page",this._style3d)}
            <div class="fp3d-3d-walls">
              <select class="fp3d-style3d" title=${this.t("style")} aria-label=${this.t("style")} @change=${n=>this.setStyle3d(n.target.value)}>
                ${Ro(n=>this.t(n),this._style3d,{auto:!0,house:!0})}
              </select>
            </div>
          </div>`:b}
      <div class="fp3d-form">${this.renderFields(e.fields,!1)}</div>
    </div>`:b}_moduleFieldMemo=null;memoFields(t,e){let n=this._moduleFieldMemo,i=this.hass;if(n&&n.item===t&&n.doc===this._doc&&n.entities===i.entities&&n.lang===i.language)return n.fields;let o=e();return this._moduleFieldMemo={item:t,doc:this._doc,entities:i.entities,lang:i.language,fields:o},o}renderModuleFields(t){return this.hass?this.renderFields(this.memoFields(t,()=>Ph(this.editorHost(),t))):b}renderModuleRoomFields(t){let e=this.floor;return!this.hass||!e?b:this.renderFields(this.memoFields(t,()=>Ih(this.editorHost(),t,e)),!1)}renderModuleFurnitureFields(t){return this.hass?this.renderFields(this.memoFields(t,()=>Eh(this.editorHost(),t))):b}_mountRefs=new WeakMap;mountRef(t){let e=this._mountRefs.get(t);return e||(e=n=>{try{t.mount(n)}catch(i){console.warn("HomePlan 3D: a module's content failed",i)}},this._mountRefs.set(t,e)),e}renderFields(t,e=!0){if(!t.length)return b;let n=this.isAdmin,i=o=>{switch(o.kind){case"heading":return m`<h3>${o.text}</h3>`;case"text":return m`<p class="fp3d-sub fp3d-wide">${o.text}</p>`;case"entity":return this.entitySelect(o.label,o.value,o.auto,this.entityOptions(o.filter),s=>o.set(s));case"select":return m`<label class="fp3d-field fp3d-wide"
            >${o.label}
            <select ?disabled=${!n} @change=${s=>o.set(s.target.value)}>
              ${o.options.map(s=>m`<option value=${s.id} ?selected=${s.id===o.value}>${s.label}</option>`)}
            </select></label
          >`;case"check":return m`<label class="fp3d-check fp3d-wide"><input type="checkbox" .checked=${o.value} ?disabled=${!n} @change=${s=>o.set(s.target.checked)} /> ${o.label}</label>`;case"input":return m`<label class="fp3d-field fp3d-wide"
            >${o.label}<input .value=${o.value} placeholder=${o.placeholder??""} ?disabled=${!n} @change=${s=>o.set(s.target.value.trim())}
          /></label>`;case"number":return m`<label class="fp3d-field fp3d-wide"
              >${o.label}
              <input
                type="number"
                inputmode="decimal"
                step=${o.step??1}
                min=${o.min??b}
                max=${o.max??b}
                placeholder=${o.placeholder??""}
                .value=${o.value===null?"":String(o.value)}
                ?disabled=${!n}
                @change=${s=>{let a=s.target.value.trim().replace(",","."),l=a===""?null:Number(a);(l===null||Number.isFinite(l))&&o.set(l)}}
              /></label>
            ${o.hint?m`<p class="fp3d-sub fp3d-wide">${o.hint}</p>`:b}`;case"button":return m`<button class="fp3d-btn ${o.primary?"fp3d-primary":""} fp3d-wide" ?disabled=${!n} title=${o.title??""} @click=${()=>o.onTap()}>${o.label}</button>`;case"lines":return Vd(o.value,!n,{label:o.label,placeholder:o.placeholder??this.t("lines_new"),add:this.t("lines_add"),remove:this.t("delete")},s=>o.set(s),!0);case"custom":return m`<div class="fp3d-wide fp3d-mod-custom" data-key=${o.key} ${pr(this.mountRef(o))}></div>`;case"images":for(let s of o.value)this.wantImage(s);return m`<div class="fp3d-field fp3d-wide">
            <span>${o.label}</span>
            ${o.value.length?m`<div class="fp3d-thumbs">
                  ${o.value.map(s=>m`<span class="fp3d-thumbwrap"
                      >${this._images[s]?m`<img class="fp3d-thumb" src=${this._images[s].url} alt="" />`:m`<span class="fp3d-thumb fp3d-thumb-empty"></span>`}
                      ${n?m`<button class="fp3d-chip" title=${this.t("delete")} @click=${()=>o.set(o.value.filter(a=>a!==s))}>✕</button>`:b}</span
                    >`)}
                </div>`:b}
            ${n?m`<label class="fp3d-btn fp3d-upload">${o.add}<input type="file" accept="image/*" multiple hidden @change=${s=>{this.uploadImages(s,a=>o.set([...o.value,...a]))}} /></label>`:b}
          </div>`}};return e?m`<section>
      <div class="fp3d-form fp3d-links">${t.map(i)}</div>
    </section>`:t.map(i)}renderRooms(t){return z`
      <g>${t.rooms.map(e=>{let n=e.points.map(i=>this.toScreen(i).join(",")).join(" ");return z`<polygon data-room=${e.id} class=${e.id===this._roomId?"fp3d-room fp3d-room-sel":"fp3d-room"} points=${n} />`})}</g>
      ${this.renderEdgeHighlight()}
      <g pointer-events="none">${t.rooms.map(e=>{let[n,i]=this.toScreen(fo(e)),o=e.id===this._roomId&&this.isAdmin&&this._tool==="select"?this.labelGrip(e):null,s=o?z`<g class="fp3d-label-grip" data-room-label=${e.id} pointer-events="all"><title>${this.t("room_label_move")}</title><circle class="fp3d-hit" cx=${o[0]} cy=${o[1]} r="14" /><circle cx=${o[0]} cy=${o[1]} r="7" /><path d=${`M${o[0]-4} ${o[1]}h8M${o[0]} ${o[1]-4}v8`} /></g>`:b;return z`<text class="fp3d-room-name" x=${n} y=${i-2}>${e.name}</text>
          <text class="fp3d-room-area" x=${n} y=${i+14}>${this.area(Pt(e.points))}</text>${s}`})}</g>
    `}labelGrip(t){let[e,n]=this.toScreen(fo(t));return[e-t.name.length*3.9-14,n-6]}labelGripAt(t){if(!this.isAdmin||this._tool!=="select"||!this._roomId)return null;let e=this.floor?.rooms.find(o=>o.id===this._roomId);if(!e)return null;let[n,i]=this.labelGrip(e);return Math.hypot(t[0]-n,t[1]-i)<=15?e:null}renderEdgeHighlight(){let t=this.room,e=this._edgeHi;if(!t||e===null||e>=t.points.length)return b;let[n,i]=this.toScreen(t.points[e]),[o,s]=this.toScreen(t.points[(e+1)%t.points.length]);return z`<line class="fp3d-edge-hi" pointer-events="none" x1=${n} y1=${i} x2=${o} y2=${s} />`}renderMeter(t){let e=this._doc.energy?.meter;if(!e||e.floor_id!==t.id)return b;let[n,i]=this.toScreen([e.x,e.z]);return z`<g class="fp3d-meter" transform="translate(${n} ${i})" pointer-events="none">
      <rect x="-11" y="-11" width="22" height="22" rx="5" />
      <path d="M1.5 -7 L-4 1 H0 L-1.5 7 L4 -1 H0 Z" />
    </g>`}renderFurniture(t){let e=this._view.scale,n=this._furnitureId?this.selection():[],i=n.length>1;return z`<g>${this.renderSelectionFrame(t,n)}${t.furniture.map(o=>{let s=n.includes(o.id),a=o.id===this._furnitureId&&!i,[l,c]=this.toScreen([o.x,o.z]),d=Math.min(o.w,o.d)*e>44,p=o.rotation*Math.PI/180,u=o.d/2+Math.max(.3,26/e),[h,f]=this.toScreen([o.x-Math.sin(p)*u,o.z+Math.cos(p)*u]),[_,v]=this.toScreen([o.x-Math.sin(p)*(o.d/2),o.z+Math.cos(p)*(o.d/2)]),g=Kt(o.type)&&!!o.entity&&o.entity!=="none"&&this.hass?.states[o.entity]?.state==="on";return z`<g data-furniture=${o.id} class=${`fp3d-furn${a||s?" fp3d-furn-sel":""}${g?" fp3d-furn-lit":""}${o.show_if?.entity&&!Na(this.hass,o)?" fp3d-furn-away":""}${Fe.includes(o.type)?" fp3d-energy-item":""}`}>
        <g transform="translate(${l} ${c}) rotate(${o.rotation}) scale(${o.mirror?-e:e} ${e})">
          <rect class="fp3d-furn-body" x=${-o.w/2} y=${-o.d/2} width=${o.w} height=${o.d} />
          <g class="fp3d-furn-sym">${$c(o.type,o.w,o.d)}</g>
          <line class="fp3d-furn-front" x1=${-o.w/2} y1=${o.d/2} x2=${o.w/2} y2=${o.d/2} />
        </g>
        ${d?z`<text x=${l} y=${c+4}>${Ce(this.hass,o.type)}</text>`:b}
      </g>
      ${a&&this.isAdmin&&!o.locked&&!Hn(o.type)?[[-1,-1],[1,-1],[1,1],[-1,1]].map(([w,y])=>{let x=Math.min(o.w,o.d)*e<48?14/e:0,[M,I]=this.toScreen(oo(o,[w,y],x));return z`<g class="fp3d-resize" data-resize=${`${o.id}:${w}:${y}`}>
              <circle cx=${M} cy=${I} r="14" class="fp3d-hit" />
              <rect x=${M-5} y=${I-5} width="10" height="10" rx="2" />
            </g>`}):b}
      ${a?(()=>{let[w,y]=this.toScreen([o.x+Math.sin(p)*(o.d/2+18/e),o.z-Math.cos(p)*(o.d/2+18/e)]);return z`<text class="fp3d-dim" x=${w} y=${y+4}>${this.m(o.w,2)} × ${this.m(o.d,2)}</text>`})():b}
      ${a&&o.locked?z`<text class="fp3d-lock" x=${h} y=${f+5}>🔒</text>`:b}
      ${a&&this.isAdmin&&!o.locked?z`<g class="fp3d-rotate" data-rotate=${o.id}>
            <line x1=${_} y1=${v} x2=${h} y2=${f} />
            <circle cx=${h} cy=${f} r="16" class="fp3d-hit" />
            <circle cx=${h} cy=${f} r="8" />
            <path d="M${h-4} ${f-1}a4 4 0 1 1 2 3.5" />
          </g>`:b}`})}</g>`}renderSelectionFrame(t,e){let n=this.drag,i=n?.kind==="marquee"?z`<rect class="fp3d-marquee" x=${Math.min(...[n.start,n.end].map(p=>this.toScreen(p)[0]))} y=${Math.min(...[n.start,n.end].map(p=>this.toScreen(p)[1]))} width=${Math.abs(this.toScreen(n.end)[0]-this.toScreen(n.start)[0])} height=${Math.abs(this.toScreen(n.end)[1]-this.toScreen(n.start)[1])} />`:b;if(e.length<2)return i;let o=t.furniture.filter(p=>e.includes(p.id)).flatMap(p=>Xt(p));if(!o.length)return i;let[s,a]=this.toScreen([Math.min(...o.map(p=>p[0])),Math.min(...o.map(p=>p[1]))]),[l,c]=this.toScreen([Math.max(...o.map(p=>p[0])),Math.max(...o.map(p=>p[1]))]),d=!this._multi.length;return z`${i}<g class=${`fp3d-selframe${d?" fp3d-selframe-block":""}`}>
      <rect x=${s-6} y=${a-6} width=${l-s+12} height=${c-a+12} rx="6" />
      <text x=${s-4} y=${a-12}>${d?`\u25A3 ${this.t("block_title")} \xB7 ${e.length}`:this.t("multi_title",{n:e.length})}</text>
    </g>`}renderBlockForm(){let t=this.selection(),e=(this.floor?.furniture??[]).filter(s=>t.includes(s.id)),n=!this._multi.length&&!!e[0]?.group,i=e.every(s=>this.isFixedItem("furniture",s.id)),o=!i&&e.some(s=>this.isFixedItem("furniture",s.id));return m`<section>
      <div class="fp3d-h3row"><h3>${n?`\u25A3 ${this.t("block_title")}`:this.t("multi_title",{n:e.length})}</h3></div>
      <p class="fp3d-sub">${this.t(n?"block_hint":"multi_hint")}</p>
      ${o?m`<p class="fp3d-sub fp3d-wv-fixnote">${this.t("block_some_fixed")}</p>`:b}
      <div class="fp3d-block-parts">
        ${e.map(s=>m`<button class="fp3d-chip" title=${this.t("block_part_edit")} @click=${()=>{this.selectItem("furniture",s.id),this._single=!!s.group}}>${s.name||Ce(this.hass,s.type)}</button>`)}
      </div>
      <div class="fp3d-actions">
        ${n?m`<button class="fp3d-btn" @click=${()=>this.ungroupSelection()}>${this.t("block_break")}</button>`:m`<button class="fp3d-btn fp3d-primary" @click=${()=>this.groupSelection()}>▣ ${this.t("block_make")}</button>`}
        <button class="fp3d-btn" @click=${()=>this.rotateSelection(-90)}>${this.t("rotate_left")}</button>
        <button class="fp3d-btn" @click=${()=>this.rotateSelection(90)}>${this.t("rotate_right")}</button>
        <button class="fp3d-btn" @click=${()=>this.duplicateFurniture()}>${this.t("duplicate")}</button>
        <button class="fp3d-btn ${o?"fp3d-primary":""}" @click=${()=>this.lockSelection(!i&&!o)}>${i?`\u{1F513} ${this.t("unfix")}`:o?`\u{1F513} ${this.t("unfix_all")}`:`\u{1F512} ${this.t("fix")}`}</button>
        <button class="fp3d-btn fp3d-danger" @click=${()=>this.deleteFurniture()}>${this.t("delete")}</button>
      </div>
      ${this.renderMultiToggle()}
    </section>`}renderMultiToggle(){return m`<label class="fp3d-check fp3d-multi-toggle"><input type="checkbox" .checked=${this._multiMode} @change=${t=>this._multiMode=t.target.checked} /> ${this.t("multi_mode")}</label>`}renderOpenings(t,e){return z`<g>${t.openings.map(n=>{let i=Ge(n,t.rooms,t.walls??[]);if(!i)return b;let{room:o,edge:s}=i,a=ki(e,n,i),l=Ue(o,s,n.offset-n.width/2),c=Ue(o,s,n.offset+n.width/2),d=(c[0]-l[0])/(n.width||1),p=(c[1]-l[1])/(n.width||1),u=(Et(o.points)>=0?1:-1)*(kc(n,t.rooms,t.walls??[],this._doc.settings.wall_interior)?-1:1),h=[-p*u,d*u],f=[.06,.06];a&&(f=a.wall.free||a.wall.roomLeft===o.id?[a.wall.left,a.wall.right]:[a.wall.right,a.wall.left]);let _=(A,H)=>this.toScreen([A[0]+h[0]*H,A[1]+h[1]*H]),v=[_(l,f[0]+.01),_(c,f[0]+.01),_(c,-f[1]-.01),_(l,-f[1]-.01)],g=n.id===this._openingId,w=po(n,a?.wall.exterior??!1),y=n.type==="door"&&Ns(w),x=`fp3d-open fp3d-open-${n.type}${y?" fp3d-open-front":""}${g?" fp3d-open-sel":""}`,M;if(n.type==="garage"){let A=_(l,f[0]-.04),H=_(c,f[0]-.04),E=_(l,f[0]+Math.min(2,n.height)),D=_(c,f[0]+Math.min(2,n.height));M=z`<line x1=${A[0]} y1=${A[1]} x2=${H[0]} y2=${H[1]} />
          <path class="fp3d-open-track" d="M${A[0]} ${A[1]}L${E[0]} ${E[1]}M${H[0]} ${H[1]}L${D[0]} ${D[1]}" />`}else if(n.type==="door"){let A=n.swing==="out",H=A?-f[1]:f[0],E=n.hinge==="left"==u>0,D=n.leaves===2,S=l,R=c,C=[],T=Zl(n.width,w,E,n);if(T){let j=Y=>Y<=.02?l:Y>=n.width-.02?c:Ue(o,s,n.offset-n.width/2+Y);S=j(T.x0),R=j(T.x1),C=T.panels.map(([Y,X])=>[j(Y),j(X)])}let O=[(S[0]+R[0])/2,(S[1]+R[1])/2],W=(D?.5:1)*Math.hypot(R[0]-S[0],R[1]-S[1]),L=(f[0]-f[1])/2,U=C.map(([j,Y])=>{let X=_(j,L+.035),K=_(Y,L+.035),st=_(j,L-.035),St=_(Y,L-.035);return z`<line class="fp3d-open-pane" x1=${X[0]} y1=${X[1]} x2=${K[0]} y2=${K[1]} /><line class="fp3d-open-pane" x1=${st[0]} y1=${st[1]} x2=${St[0]} y2=${St[1]} />`}),G=(j,Y)=>{let[X,K]=_(j,H),[st,St]=_(Y,H),We=_(j,H+(A?-W:W)),Ht=W*this._view.scale,Fn=(We[0]-X)*(St-K)-(We[1]-K)*(st-X);return z`<path d="M${X} ${K}L${We[0]} ${We[1]}A${Ht} ${Ht} 0 0 ${Fn>0?1:0} ${st} ${St}" />`};M=z`${U}${w==="passage"?z`<line class="fp3d-open-passage" x1=${_(l,L)[0]} y1=${_(l,L)[1]} x2=${_(c,L)[0]} y2=${_(c,L)[1]} />`:w==="sliding"?z`<line x1=${_(S,H)[0]} y1=${_(S,H)[1]} x2=${_(R,H)[0]} y2=${_(R,H)[1]} />`:D?z`${G(S,O)}${G(R,O)}`:G(E?S:R,E?R:S)}`}else{let A=(f[0]-f[1])/2,H=_(l,A+.035),E=_(c,A+.035),D=_(l,A-.035),S=_(c,A-.035),R=[(l[0]+c[0])/2,(l[1]+c[1])/2],C=_(R,f[0]),T=_(R,-f[1]);if(w==="slide"){let O=n.hinge==="left"==u>0,W=St=>[l[0]+(c[0]-l[0])*St,l[1]+(c[1]-l[1])*St],[L,U,G,j]=O?[W(0),W(.55),W(.45),W(1)]:[W(.45),W(1),W(0),W(.55)],Y=_(L,A-.04),X=_(U,A-.04),K=_(G,A+.04),st=_(j,A+.04);M=z`<line x1=${Y[0]} y1=${Y[1]} x2=${X[0]} y2=${X[1]} /><line x1=${K[0]} y1=${K[1]} x2=${st[0]} y2=${st[1]} />`}else M=z`<line x1=${H[0]} y1=${H[1]} x2=${E[0]} y2=${E[1]} /><line x1=${D[0]} y1=${D[1]} x2=${S[0]} y2=${S[1]} />${n.leaves===2?z`<line x1=${C[0]} y1=${C[1]} x2=${T[0]} y2=${T[1]} />`:b}`}let I=_(l,(f[0]-f[1])/2),$=_(c,(f[0]-f[1])/2);return z`<g data-opening=${n.id} class=${x}>
        <line class="fp3d-open-hit" x1=${I[0]} y1=${I[1]} x2=${$[0]} y2=${$[1]} />
        <polygon class="fp3d-open-gap" points=${v.map(A=>A.join(",")).join(" ")} />
        ${M}
      </g>`})}</g>`}renderDevices(t){return z`<g>${t.placements.map(e=>{let n=ot(e.entity_id);if(!n)return b;let[i,o]=this.toScreen([e.x,e.z]),s=this.hass?.states[e.entity_id]?.state==="on",a=e.entity_id===this._deviceId,l=`fp3d-device${s?" fp3d-device-on":""}${a?" fp3d-device-sel":""}`;return z`${n==="camera"?this.renderCameraWedge(e,a):b}<g data-device=${e.entity_id} class=${l} transform="translate(${i} ${o})">
        <title>${ht(this.hass,e.entity_id)}</title>
        <circle r="18" class="fp3d-hit" /><circle r="12" />
        <path d=${Ii(n)} transform="translate(-7.2 -7.2) scale(0.6)" />
      </g>
      ${a&&e.locked?z`<text class="fp3d-lock" x=${i+16} y=${o-12}>🔒</text>`:b}`})}</g>`}renderCameraWedge(t,e){let n=t.mount==="ceiling",i=t.fov??(n?360:90),o=t.reach??(n?3:4.5),s=(t.rotation??0)*Math.PI/180,a=(y,x)=>this.toScreen([t.x-Math.sin(s+y)*x,t.z+Math.cos(s+y)*x]),[l,c]=this.toScreen([t.x,t.z]),d=Math.min(i,359.9)*Math.PI/180/2,[p,u]=a(-d,o),[h,f]=a(d,o),_=o*this._view.scale,v=i>=360?"":`M${l} ${c}L${p} ${u}A${_} ${_} 0 ${d>Math.PI/2?1:0} 1 ${h} ${f}Z`,[g,w]=a(0,o);return z`<g class="fp3d-wedge ${e?"fp3d-wedge-sel":""}">
      ${i>=360?z`<circle cx=${l} cy=${c} r=${_} />`:z`<path d=${v} />`}
      ${e&&this.isAdmin&&!t.locked?z`<g class="fp3d-rotate" data-aim=${t.entity_id}>
            <line x1=${l} y1=${c} x2=${g} y2=${w} />
            <circle cx=${g} cy=${w} r="16" class="fp3d-hit" />
            <circle cx=${g} cy=${w} r="8" />
            <path d="M${g-4} ${w-1}a4 4 0 1 1 2 3.5" />
          </g>`:b}
    </g>`}renderHandles(t){let e=t.points,n=e.length,i=e.map((s,a)=>{let l=e[(a+1)%n],[c,d]=this.toScreen(s),[p,u]=this.toScreen(l),h=Math.hypot(l[0]-s[0],l[1]-s[1]),f=(c+p)/2,_=(d+u)/2,[v,g]=this.toScreen(Tt(e)),w=-(u-d),y=p-c,x=Math.hypot(w,y)||1;w/=x,y/=x,w*(f-v)+y*(_-g)<0&&(w=-w,y=-y);let M=Math.hypot(p-c,u-d);return z`
        ${M>50?Math.abs(w)>Math.abs(y)?z`<text class="fp3d-dim" style="text-anchor:${w>0?"start":"end"}" x=${f+w*13} y=${_+y*13+4}>${this.m(h,2)}</text>`:z`<text class="fp3d-dim" x=${f+w*16} y=${_+y*16+4}>${this.m(h,2)}</text>`:b}
        ${M>36?z`<g data-mid=${a} class="fp3d-mid"><circle cx=${f} cy=${_} r="14" class="fp3d-hit" /><circle cx=${f} cy=${_} r="6" /><path d="M${f-3} ${_}h6M${f} ${_-3}v6" /></g>`:b}
      `}),o=e.map((s,a)=>{let[l,c]=this.toScreen(s);return z`<g data-vertex=${a} class=${a===this._vertex?"fp3d-vertex fp3d-vertex-sel":"fp3d-vertex"}><circle cx=${l} cy=${c} r="16" class="fp3d-hit" /><circle cx=${l} cy=${c} r="6" /></g>
        <text class="fp3d-vertex-no" x=${l+9} y=${c-9}>${a+1}</text>`});return z`<g>${i}${o}</g>`}renderDraft(){let t=this.drag;if(t?.kind==="freewall"){let[i,o]=this.toScreen(t.start),[s,a]=this.toScreen(t.end),l=Math.hypot(t.end[0]-t.start[0],t.end[1]-t.start[1]);return z`<g pointer-events="none">
        <line class="fp3d-draft fp3d-draft-wall" x1=${i} y1=${o} x2=${s} y2=${a} />
        <text class="fp3d-dim" x=${(i+s)/2} y=${(o+a)/2-10}>${this.m(l,2)}</text>
      </g>`}if(t?.kind==="rect"){let[i,o]=this.toScreen(t.start),[s,a]=this.toScreen(t.end),l=Math.abs(t.end[0]-t.start[0]),c=Math.abs(t.end[1]-t.start[1]);return z`<g pointer-events="none">
        <rect class="fp3d-draft" x=${Math.min(i,s)} y=${Math.min(o,a)} width=${Math.abs(s-i)} height=${Math.abs(a-o)} />
        <text class="fp3d-dim" x=${(i+s)/2} y=${Math.min(o,a)-8}>${this.m(l,2)} × ${this.m(c,2)}</text>
      </g>`}if(this._tool!=="polygon"&&this._tool!=="measure"&&!this.drawingPoints)return b;let e=[...this._draft,...this._cursor&&this._draft.length?[this._cursor]:[]],n=e.map(i=>this.toScreen(i));return z`<g pointer-events="none">
      ${n.length>1?z`<polyline class="fp3d-draft" points=${n.map(i=>i.join(",")).join(" ")} />`:b}
      ${n.slice(1).map((i,o)=>{let s=n[o];return Math.hypot(i[0]-s[0],i[1]-s[1])<30?b:z`<text class="fp3d-dim" x=${(s[0]+i[0])/2} y=${(s[1]+i[1])/2-6}>${this.m(Math.hypot(e[o+1][0]-e[o][0],e[o+1][1]-e[o][1]),2)}</text>`})}
      ${this._draft.map((i,o)=>{let[s,a]=this.toScreen(i);return z`<circle class=${o===0&&this._draft.length>=3?"fp3d-draft-pt fp3d-draft-first":"fp3d-draft-pt"} cx=${s} cy=${a} r=${o===0&&this._draft.length>=3?9:5} />`})}
      ${this._cursor?z`<circle class="fp3d-cursor" cx=${this.toScreen(this._cursor)[0]} cy=${this.toScreen(this._cursor)[1]} r="4" />`:b}
    </g>`}renderGuides(){let t=this._guides,{w:e,h:n}=this._size;return z`<g pointer-events="none">
      ${t.x!==void 0?z`<line class="fp3d-guide" x1=${this.toScreen([t.x,0])[0]} y1="0" x2=${this.toScreen([t.x,0])[0]} y2=${n} />`:b}
      ${t.z!==void 0?z`<line class="fp3d-guide" x1="0" y1=${this.toScreen([0,t.z])[1]} x2=${e} y2=${this.toScreen([0,t.z])[1]} />`:b}
      ${t.point?z`<circle class="fp3d-snap" cx=${this.toScreen(t.point)[0]} cy=${this.toScreen(t.point)[1]} r="9" />`:b}
    </g>`}get unit(){return yr(this.hass,this._doc.settings.units)}m(t,e=2){return Ac(t,this.unit,n=>Jt(this.hass,n,e))}area(t){return Rc(Math.abs(t),this.unit,e=>Jt(this.hass,e,1))}lenValue(t){return this.unit==="imperial"?xn(t):String(k(t))}readLen(t){if(this.unit==="imperial")return $r(t,"imperial");let e=parseFloat(t.replace(",","."));return Number.isFinite(e)?e:null}minMountY(t,e=this.floor){return e&&!e.rooms.some(n=>n.points.length>=3&&B([t.x,t.z],n.points))?Ng:0}len(t,e,n,i=.01,o){return this.unit!=="imperial"?this.num(t,e,n,i,o):m`<label class="fp3d-field"
      >${Mi(t,"imperial")}
      <input
        type="text"
        inputmode="text"
        spellcheck="false"
        .value=${xn(e)}
        ?disabled=${!this.isAdmin}
        @change=${s=>{let a=s.target,l=$r(a.value,"imperial");l!==null?n(o!==void 0?Math.max(o,l):l):a.value=xn(e)}}
    /></label>`}num(t,e,n,i=.01,o){return m`<label class="fp3d-field"
      >${t}
      <input
        type="number"
        inputmode="decimal"
        step=${i}
        min=${o??b}
        .value=${String(k(e))}
        ?disabled=${!this.isAdmin}
        @change=${s=>{let a=parseFloat(s.target.value.replace(",","."));Number.isFinite(a)&&n(a)}}
    /></label>`}rightPress=null;rightUp=-1e9;lastTap=null;doubleTap(t,e){let n=performance.now(),i=t.detail>=2||this.lastTap?.key===e&&n-this.lastTap.at<450;return this.lastTap=i?null:{key:e,at:n},i}selectFrom3d(t,e){this.selectItem(t,e),this._sideOpen=!1}setSidePinned(t){this._sidePinned=t,this._sideOpen=!1;try{localStorage.setItem("homeplan3d.sidePinned",t?"1":"0")}catch{}}setSideFolded(t){if(this._split&&!this._sidePinned){this._sideOpen=!t;return}this._sideMin=t;try{localStorage.setItem("homeplan3d.sideMin",t?"1":"0")}catch{}}renderSideGrip(){if(this.narrow)return b;let t=n=>{this.sideDrag&&(this._sideWidth=Math.min(640,Math.max(280,Math.round(this.sideDrag.width+(this.sideDrag.x-n.clientX)))))},e=n=>{if(this.sideDrag){this.sideDrag=null,n.currentTarget.releasePointerCapture(n.pointerId);try{localStorage.setItem("homeplan3d.sideWidth",String(this._sideWidth))}catch{}}};return m`<div
      class="fp3d-side-grip"
      title=${this.t("side_resize")}
      @pointerdown=${n=>{this.sideDrag={x:n.clientX,width:this._sideWidth},n.currentTarget.setPointerCapture(n.pointerId),n.preventDefault()}}
      @pointermove=${t}
      @pointerup=${e}
      @pointercancel=${e}
    ></div>`}renderAside(t){let e=this._split&&!this._sidePinned&&!this.narrow;return!this.narrow&&(e?!this._sideOpen:this._sideMin)?m`<aside class="fp3d-side fp3d-side-strip">
        <button class="fp3d-strip-btn" title=${this.t("side_open")} @click=${()=>this.setSideFolded(!1)}>‹</button>
        ${this._furnitureId||this._deviceId||this._openingId||this._roomId?m`<button class="fp3d-strip-btn fp3d-strip-hot" title=${this.t("side_details")} @click=${()=>this.setSideFolded(!1)}>⚙</button>`:b}
      </aside>`:e?m`<aside class="fp3d-side fp3d-side-strip"></aside>
      <aside class="fp3d-side fp3d-side-overlay">
        ${this.renderSideGrip()}
        ${this.renderPinRow(!0)}
        ${this.renderSide(t)}
      </aside>`:m`<aside class="fp3d-side">${this.renderSideGrip()}${this.renderPinRow()}${this.renderSide(t)}</aside>`}renderPinRow(t=!1){if(this.narrow)return b;let e=m`<button class="fp3d-btn" title=${this.t("side_fold_hint")} @click=${()=>this.setSideFolded(!0)}>${this.t("side_close")} ›</button>`;return this._split?m`<div class="fp3d-pin-row">
      ${e}
      <button class="fp3d-btn" aria-pressed=${this._sidePinned} title=${this.t("side_pin_hint")} @click=${()=>this.setSidePinned(!this._sidePinned)}>
        📌 ${this.t(this._sidePinned?"side_pinned":"side_pin")}
      </button>
    </div>`:m`<div class="fp3d-pin-row">${e}</div>`}renderSide(t){let e=this._doc?.floors??[],n=this.room,i=this.isAdmin,o=Object.values(this.hass?.areas??{}).sort((a,l)=>a.name.localeCompare(l.name));if(this._tool==="roof")return this.renderRoofPanel();if(this._tool==="energy")return this.renderEnergyPanel();if(this._tool==="pool")return this.renderPoolPanel(t);if(this._tool==="furniture"&&t&&i)return m`${this.furnitureItem?this.renderFurnitureForm(this.furnitureItem):b} ${this.renderFurnitureLibrary()}`;let s=this._tool==="measure"?null:this.furnitureItem?this.renderFurnitureForm(this.furnitureItem):this.opening?this.renderOpeningForm(this.opening):this.device?this.renderDeviceForm(this.device):this.outdoorArea?this.renderOutdoorForm(this.outdoorArea):this.freeWall?this.renderFreeWallForm(this.freeWall):null;return s?m`<button class="fp3d-btn fp3d-back" @click=${()=>this.selectItem("room",this._roomId)}>‹ ${this.t(n?"back_to_room":"back_to_floor",{room:n?.name??""})}</button>
        ${s}`:n&&this._tool!=="measure"?m`<button class="fp3d-btn fp3d-back" @click=${()=>this.selectItem("room",null)}>‹ ${this.t("back_to_floor")}</button>
        ${this.renderRoomForm(n,o)} ${this.renderDeviceList(n)}`:m`
      ${i?b:m`<p class="fp3d-note">${this.t("read_only")}</p>`}
      <section>
        <h3>${t?this.t("floor_settings_of",{floor:t.name}):this.t("floors")}</h3>
        ${e.length?b:m`<p class="fp3d-sub">${this.t("floor_none_hint")}</p>`}
        ${i&&t?m`<button class="fp3d-btn" aria-pressed=${!!this._doc.settings.lock_plan} title=${this.t("lock_plan_hint")} @click=${()=>this.toggleLockPlan()}>
              ${this.t(this._doc.settings.lock_plan?"plan_unlock":"plan_lock")}
            </button>`:b}
        ${t?m`<div class="fp3d-form">
              <label class="fp3d-field fp3d-wide"
                >${this.t("floor_name")}
                <input .value=${t.name} ?disabled=${!i} @change=${a=>this.updateFloor({name:a.target.value})}
              /></label>
              ${this.len(this.t("elevation"),t.elevation,a=>this.updateFloor({elevation:a}))}
              ${i?m`<div class="fp3d-field fp3d-wide fp3d-shift" title=${this.t("floor_shift_hint")}>
                    <span>${this.t("floor_shift")}</span>
                    <!-- which way each number moves the floor (#894): the plan's x to the right, z downwards -->
                    <label class="fp3d-shift-axis"
                      >${this.t("floor_shift_x")}
                      <input type="number" step="0.05" .value=${String(this._shiftX)} @change=${a=>this._shiftX=Number(a.target.value)||0}
                    /></label>
                    <label class="fp3d-shift-axis"
                      >${this.t("floor_shift_z")}
                      <input type="number" step="0.05" .value=${String(this._shiftZ)} @change=${a=>this._shiftZ=Number(a.target.value)||0}
                    /></label>
                    <button class="fp3d-btn" ?disabled=${!this._shiftX&&!this._shiftZ} @click=${()=>this.shiftFloor(this._shiftX,this._shiftZ)}>${this.t("floor_shift_apply")}</button>
                    <button class="fp3d-btn" title=${this.t("floor_turn_hint")} @click=${()=>{this.turnFloor()}}>${this.t("floor_turn")}</button>
                    <button class="fp3d-btn" title=${this.t("floor_start_view_hint")} @click=${()=>this.rememberFloorView()}>${this.t("floor_start_view")}</button>
                    ${t.start_view?m`<button class="fp3d-btn" title=${this.t("floor_start_view_reset")} @click=${()=>this.updateFloor({start_view:null})}>↺</button>`:b}
                    <label class="fp3d-check fp3d-wide" title=${this.t("floor_shift_all_hint")}
                      ><input type="checkbox" .checked=${this._shiftAll} @change=${a=>this._shiftAll=a.target.checked} />
                      ${this.t("floor_shift_all")}</label
                    >
                  </div>`:b}
              ${this.len(this.t("height"),t.height,a=>this.updateFloor({height:Math.max(1,a)}),.05,1)}
              ${Object.keys(this.hass?.floors??{}).length?m`<label class="fp3d-field fp3d-wide"
                    >${this.t("ha_floor")}
                    <select ?disabled=${!i} @change=${a=>this.updateFloor({ha_floor:a.target.value||null})}>
                      <option value="" ?selected=${!t.ha_floor}>${this.t("no_ha_floor")}</option>
                      ${Object.values(this.hass?.floors??{}).filter(a=>a.floor_id===t.ha_floor||!e.some(l=>l.ha_floor===a.floor_id)).map(a=>m`<option value=${a.floor_id} ?selected=${a.floor_id===t.ha_floor}>${a.name}</option>`)}
                    </select></label
                  >`:b}
              ${i&&this.unplacedAreas(t).length?m`<div class="fp3d-actions fp3d-wide">
                    <button class="fp3d-btn fp3d-primary" title=${this.t("area_rooms_hint")} @click=${()=>this.addAreaRooms(t)}>
                      ${this.t("area_rooms",{n:this.unplacedAreas(t).length})}
                    </button>
                  </div>`:b}
              ${i?m`<div class="fp3d-actions fp3d-wide">
                    <button class="fp3d-btn" title=${this.t("floor_order_hint")} @click=${()=>this.moveFloor(1)}>${this.t("move_up")}</button>
                    <button class="fp3d-btn" title=${this.t("floor_order_hint")} @click=${()=>this.moveFloor(-1)}>${this.t("move_down")}</button>
                    <button class="fp3d-btn" title=${this.t("floor_copy_hint")} @click=${()=>this.duplicateFloor()}>${this.t("floor_copy")}</button>
                    <button class="fp3d-btn fp3d-danger" @click=${()=>this.deleteFloor()}>${this.t("delete_floor")}</button>
                  </div>
                  <div class="fp3d-actions fp3d-wide">
                    <button class="fp3d-btn" title=${this.t("gaps_hint")} ?disabled=${t.rooms.length<2} @click=${()=>this.closeFloorGaps()}>
                      ${this.t("gaps_close")}
                    </button>
                    <button class="fp3d-btn" title=${this.t("straighten_hint")} ?disabled=${!t.rooms.length} @click=${()=>this.straightenFloor()}>
                      ${this.t("straighten")}
                    </button>
                  </div>
                  ${this._notice?m`<p class="fp3d-sub fp3d-wide fp3d-notice">${this._notice}</p>`:b}`:b}
            </div>`:b}
      </section>
      ${this._tool==="measure"&&t?this.renderMeasureForm():this.freeWall?this.renderFreeWallForm(this.freeWall):this.outdoorArea?this.renderOutdoorForm(this.outdoorArea):this.opening?this.renderOpeningForm(this.opening):this.furnitureItem?this.renderFurnitureForm(this.furnitureItem):this.device?this.renderDeviceForm(this.device):n?m`${this.renderRoomForm(n,o)} ${this.renderDeviceList(n)}`:t?this.renderRoomList(t):b}
      ${this.renderHelpLinks()}
      ${i&&!1?this.renderPresenceSettings():b}
      ${t&&i?this.renderBackgroundForm(t):b}
    `}moveRoom(t,e){this.change((n,i)=>{let o=i.rooms.findIndex(l=>l.id===t),s=o+e;if(o<0||s<0||s>=i.rooms.length)return;let[a]=i.rooms.splice(o,1);i.rooms.splice(s,0,a)})}renderRoomList(t){return t.rooms.length?m`<section>
      <h3>${this.t("rooms")}</h3>
      <div class="fp3d-room-list">
        ${t.rooms.map((e,n)=>m`<div class="fp3d-row fp3d-dev-row">
            <button class="fp3d-row fp3d-room-btn" @click=${()=>this.selectItem("room",e.id)}>
              <span>${e.name}</span><span class="fp3d-muted">${this.area(Pt(e.points))}</span>
            </button>
            ${this.isAdmin&&t.rooms.length>1?m`<button class="fp3d-pin" title=${this.t("room_order_up")} ?disabled=${n===0} @click=${()=>this.moveRoom(e.id,-1)}>↑</button>
                  <button class="fp3d-pin" title=${this.t("room_order_down")} ?disabled=${n===t.rooms.length-1} @click=${()=>this.moveRoom(e.id,1)}>↓</button>`:b}
          </div>`)}
      </div>
    </section>`:b}renderRoomOpenings(t){let e=(this.floor?.openings??[]).filter(n=>n.room_id===t.id);return e.length?m`<details class="fp3d-points">
      <summary>${this.t("room_openings")} (${e.length})</summary>
      <div class="fp3d-room-list">
        ${e.map(n=>m`<button class="fp3d-row" @click=${()=>(this.selectItem("opening",n.id),this.renderRoot.querySelector(".fp3d-side")?.scrollTo(0,0))}>
            <span>${this.t(`preset_${uo(n)}`)}</span><span class="fp3d-muted">${this.m(n.width,2)}</span>
          </button>`)}
      </div>
    </details>`:b}renderRoomForm(t,e){let n=this.isAdmin,i=mo(t.points),o=zt(t.points);return m`<section>
      <div class="fp3d-h3row"><h3>${this.t("room")}</h3>${this.fixButton("room",t.id)}</div>
      <button class="fp3d-btn fp3d-wv-open" title=${this.t("wall_view_open")} @click=${()=>this.openRoomWalls(t)}>▦ ${this.t("wall_view_room")}</button>
      <div class="fp3d-form">
        <label class="fp3d-field fp3d-wide"
          >${this.t("room_name")}
          <input .value=${t.name} ?disabled=${!n} @change=${s=>this.updateRoom({name:s.target.value})}
        /></label>
        ${t.label_offset&&n?m`<button class="fp3d-btn fp3d-wide" title=${this.t("room_label_move")} @click=${()=>this.updateRoom({label_offset:null})}>⌖ ${this.t("room_label_reset")}</button>`:b}
        <label class="fp3d-field fp3d-wide" title=${this.t("aliases_hint")}
          >${this.t("aliases")}
          <input type="text" maxlength="240" .value=${(t.aliases??[]).join(", ")} ?disabled=${!n} placeholder=${this.t("aliases_placeholder")} @change=${s=>this.updateRoom({aliases:lo(s.target.value)})}
        /></label>
        <label class="fp3d-field fp3d-wide"
          >${this.t("area")}
          <select ?disabled=${!n} @change=${s=>this.setArea(s.target.value)}>
            <option value="" ?selected=${!t.area_id}>${this.t("no_area")}</option>
            ${e.map(s=>m`<option value=${s.area_id} ?selected=${s.area_id===t.area_id}>${s.name}</option>`)}
          </select></label
        >
        ${this.entitySelect(this.t("room_cleaning"),t.cleaning??null,void 0,this.entityOptions(s=>/^(script|button|input_button|scene|automation)\./.test(s)),s=>this.updateRoom({cleaning:s==="none"?null:s}))}
        <p class="fp3d-sub fp3d-wide">${this.t("room_cleaning_hint")}</p>
        <label class="fp3d-field fp3d-wide"
          >${this.t("material")}
          <select ?disabled=${!n} @change=${s=>this.updateRoom({floor_material:s.target.value})}>
            ${Cl.map(s=>m`<option value=${s} ?selected=${s===t.floor_material}>${this.t(`mat_${s}`)}</option>`)}
          </select></label
        >
        ${i?m`${this.len(this.t("x"),o.x0,s=>this.setRect("x",s))} ${this.len(this.t("z"),o.z0,s=>this.setRect("z",s))}
            ${this.len(this.t("width"),o.x1-o.x0,s=>this.setRect("w",s),.01,.05)}
            ${this.len(this.t("depth"),o.z1-o.z0,s=>this.setRect("d",s),.01,.05)}`:b}
      </div>
      <div class="fp3d-form">
        <label class="fp3d-field" title=${this.t("room_ceiling_hint")}
          >${Mi(this.t("room_ceiling"),this.unit)}
          <input
            type=${this.unit==="imperial"?"text":"number"}
            step="0.05"
            min="1"
            placeholder=${this.floor?this.lenValue(this.floor.height):""}
            .value=${t.ceiling_height!=null?this.lenValue(t.ceiling_height):""}
            ?disabled=${!n}
            @change=${s=>{let a=s.target.value.trim(),l=a===""?null:this.readLen(a);this.updateRoom({ceiling_height:l===null||l<=0?null:Math.min(30,Math.max(1,l))})}}
        /></label>
        <p class="fp3d-sub fp3d-wide">${this.t("room_ceiling_hint")}</p>
      </div>
      <div class="fp3d-actions">
        <button class="fp3d-btn" title=${this.t("room_start_view_hint")} ?disabled=${!n} @click=${()=>this.rememberRoomView()}>${this.t("room_start_view")}</button>
        ${t.start_view?m`<button class="fp3d-btn" title=${this.t("room_start_view_reset")} ?disabled=${!n} @click=${()=>this.updateRoom({start_view:null})}>↺</button>`:b}
      </div>
      <p class="fp3d-sub" title=${this.t("room_area_net_hint")}>${this.t("room_area_net",{a:this.area(Pt(t.points)),n:this.area(Ec(t,this.floor,{exterior:this._doc.settings.wall_exterior,interior:this._doc.settings.wall_interior}))})}</p>
      <p class="fp3d-sub fp3d-room-id">${this.t("room_id")} <code title=${this.t("copy")} @click=${()=>{navigator.clipboard?.writeText(t.id).catch(()=>{})}}>${t.id}</code></p>
      ${this.renderEdgeHeights(t)} ${this.renderRoomClimate(t)} ${this.renderRoomOpenings(t)}
      <details class="fp3d-points" ?open=${!i}>
        <summary>${this.t("points")} (${t.points.length})</summary>
        ${t.points.map((s,a)=>m`<div class="fp3d-point ${a===this._vertex?"fp3d-point-sel":""}">
            <span class="fp3d-muted">${a+1}</span>
            ${this.len(this.t("x"),s[0],l=>this.setPoint(a,0,l))} ${this.len(this.t("z"),s[1],l=>this.setPoint(a,1,l))}
            ${n?m`<button class="fp3d-btn" title=${this.t("delete_point")} ?disabled=${t.points.length<=3} @click=${()=>this.deleteVertex(a)}>
                  ×
                </button>`:b}
          </div>`)}
      </details>
      ${n?m`<div class="fp3d-actions">
            <button class="fp3d-btn fp3d-primary" @click=${()=>this._packages=!this._packages}>${this.t("pkg_open")}</button>
            <button class="fp3d-btn" @click=${()=>this.openSpotForm(t)}>${this.t("spots_place")}</button>
            <button class="fp3d-btn" @click=${()=>this.duplicateRoom()}>${this.t("duplicate")}</button>
            <button class="fp3d-btn" title=${this.t("room_card_hint")} @click=${()=>this.roomCard(t)}>🖥 ${this.t("room_card")}</button>
            <button class="fp3d-btn fp3d-danger" @click=${()=>this.deleteRoom()}>${this.t("delete")}</button>
          </div>`:b}
      ${this.renderModuleRoomFields(t)}
      ${this._spots?this.renderSpotForm(t):b}
      ${this._packages?m`<div class="fp3d-packages">
            ${xh.map(s=>m`<button class="fp3d-btn" @click=${()=>this.applyPackage(t,s)}>
                <b>${this.t(`pkg_${s}`)}</b><span>${this.t(`pkg_${s}_desc`)}</span>
              </button>`)}
            <p class="fp3d-sub">${this.t("pkg_hint")}</p>
          </div>`:b}
    </section>`}applyPackage(t,e){if(!this.isAdmin)return;let n=kh(t,e,()=>q("furniture"));this.change((i,o)=>o.furniture.push(...n)),this._packages=!1,this._notice=this.t("pkg_done",{n:n.length})}openSpotForm(t){let e=zt(t.points),n=this.hass?ze(this.hass,t.area_id).filter(i=>i.startsWith("light.")):[];this._spots={type:"lamp_downlight",rows:Math.max(1,Math.round((e.z1-e.z0)/1.2)),cols:Math.max(1,Math.round((e.x1-e.x0)/1.2)),entity:n[0]??null}}placeSpots(t){let e=this._spots;if(!e||!this.isAdmin)return;let[n,i,o]=xe[e.type],s=Cs(t,e.rows,e.cols).map(([a,l])=>({id:q("furniture"),type:e.type,x:a,z:l,rotation:0,w:n,d:i,h:o,variant:null,entity:e.entity??"none",power:null}));this.change((a,l)=>l.furniture.push(...s)),this._spots=null,this._notice=this.t("spots_placed",{n:s.length})}renderSpotForm(t){let e=this._spots,n=Cs(t,e.rows,e.cols).length,i=this.entityOptions(s=>/^(light|switch|input_boolean)\./.test(s)),o=s=>this._spots={...e,...s};return m`<div class="fp3d-form fp3d-spot-form">
      <label class="fp3d-field fp3d-wide"
        >${this.t("spots_type")}
        <select @change=${s=>o({type:s.target.value})}>
          ${["lamp_downlight","lamp_spot","lamp_panel","lamp_ceiling"].map(s=>m`<option value=${s} ?selected=${s===e.type}>${this.t(`furn_${s}`)}</option>`)}
        </select></label
      >
      ${this.num(this.t("spots_cols"),e.cols,s=>o({cols:Math.max(1,Math.min(12,Math.round(s)))}),1,1)}
      ${this.num(this.t("spots_rows"),e.rows,s=>o({rows:Math.max(1,Math.min(12,Math.round(s)))}),1,1)}
      ${this.entitySelect(this.t("furn_entity_light"),e.entity,void 0,i,s=>o({entity:s}))}
      <div class="fp3d-actions fp3d-wide">
        <button class="fp3d-btn fp3d-primary" ?disabled=${!n} @click=${()=>this.placeSpots(t)}>${this.t("spots_add",{n})}</button>
        <button class="fp3d-btn" @click=${()=>this._spots=null}>${this.t("cancel")}</button>
      </div>
      <p class="fp3d-sub fp3d-wide">${this.t("spots_hint")}</p>
    </div>`}iconInput(t,e){let n=t?t.startsWith("mdi:")?t:`mdi:${t}`:"";return m`<label class="fp3d-field fp3d-wide" title=${this.t("marker_icon_hint")}
      >${this.t("marker_icon")}
      <span class="fp3d-icon-row">
        <input type="text" placeholder="mdi:thermometer" .value=${t??""} ?disabled=${!this.isAdmin} @change=${i=>e(i.target.value.trim().replace(/^mdi:/,"")||null)} />
        ${n?Nd(`<ha-icon icon="${n.replace(/[^a-z0-9:-]/gi,"")}"></ha-icon>`):b}
      </span></label
    >`}markerSelect(t,e){return m`<label class="fp3d-field fp3d-wide" title=${this.t("marker_show_hint")}
      >${this.t("marker_show")}
      <select ?disabled=${!this.isAdmin} @change=${n=>e(n.target.value||null)}>
        <option value="" ?selected=${!t}>${this.t("marker_show_auto")}</option>
        ${xl.map(n=>m`<option value=${n} ?selected=${n===t}>${this.t(`marker_show_${n}`)}</option>`)}
      </select></label
    >`}isOutageChoice=t=>Yc(this.hass?.states[t])||t===this._doc.settings.outage_entity;_optionsMemo=new WeakMap;entityOptions(t){let e=this._optionsMemo.get(t),n=Object.keys(this.hass?.states??{}).length;if(e&&e.entities===this.hass?.entities&&e.count===n)return e.options;let i=this.entityOptionsOf(t);return this._optionsMemo.set(t,{entities:this.hass?.entities,count:n,options:i}),i}entityOptionsOf(t){let e=n=>{let i=this.hass?ue(this.hass,n):null;return i?this.hass?.areas?.[i]?.name:void 0};return Object.keys(this.hass?.states??{}).filter(t).map(n=>({id:n,label:`${ht(this.hass,n)}${e(n)?` \xB7 ${e(n)}`:""}`})).sort((n,i)=>n.label.localeCompare(i.label))}entitySelect(t,e,n,i,o){let s=n===void 0?null:n?this.t("entity_auto",{name:ht(this.hass,n)}):this.t("entity_auto_none"),a=[...s!==null?[{id:"__auto",label:s}]:[],{id:"none",label:this.t("entity_none")}];return m`<label class="fp3d-field fp3d-wide"
      >${t}
      <fp3d-entity-picker
        .options=${i}
        .fixed=${a}
        .value=${e===null?s!==null?"__auto":"none":e}
        .placeholder=${this.t("entity_search")}
        ?disabled=${!this.isAdmin}
        @change=${c=>{c.stopPropagation(),o(c.detail.value==="__auto"?null:c.detail.value)}}
      ></fp3d-entity-picker></label
    >`}openingIsExterior(t){let e=this.floor,n=e?Ge(t,e.rooms,e.walls??[]):null;if(!e||!n)return!1;let i=Ot(e.rooms,{exterior:this._doc.settings.wall_exterior,interior:this._doc.settings.wall_interior},e.walls??[]);return ki(i.walls,t,n)?.wall.exterior??!1}renderSidelightFields(t){if(t.type!=="door")return b;let e=po(t,this.openingIsExterior(t));if(e!=="sidelight"&&e!=="sidelights")return b;let n=this.isAdmin,i=(o,s)=>m`<label class="fp3d-field"
      >${this.t(s)}
      <input
        type="number"
        step="0.05"
        min="0.1"
        max="3"
        placeholder=${this.t("sidelight_auto")}
        .value=${t[o]==null?"":String(t[o])}
        ?disabled=${!n}
        @change=${a=>{let l=Number(a.target.value);this.updateOpening({[o]:Number.isFinite(l)&&l>0?Math.min(3,Math.max(.1,Math.round(l*100)/100)):null})}}
      />
    </label>`;return e==="sidelight"?m`<label class="fp3d-check" title=${this.t("sidelight_hinge_hint")}
            ><input type="checkbox" .checked=${!!t.sidelight_hinge} ?disabled=${!n} @change=${o=>this.updateOpening({sidelight_hinge:o.target.checked})} />
            ${this.t("sidelight_hinge")}</label
          >
          ${i("sidelight_width","sidelight_width")}`:m`${i("sidelight_width","sidelight_width_left")} ${i("sidelight_width2","sidelight_width_right")}`}renderStyleSelect(t){let e=t.type==="door"?Ws:Vs,n=po({type:t.type,style:null},this.openingIsExterior(t)),i=t.style&&e.includes(t.style)?t.style:"";return m`<label class="fp3d-field fp3d-wide"
      >${this.t("opening_style")}
      <select ?disabled=${!this.isAdmin} @change=${o=>this.updateOpening({style:o.target.value||null})}>
        <option value="" ?selected=${!i}>${this.t("style_auto",{style:this.t(`style_${n}`)})}</option>
        ${e.map(o=>m`<option value=${o} ?selected=${o===i}>${this.t(`style_${o}`)}</option>`)}
      </select></label
    >`}renderOpeningForm(t){let e=this.isAdmin,n=t.type==="window",i=t.type==="garage",o=g=>{if(!this.hass)return null;let w=structuredClone(this._doc.floors);for(let y of w)for(let x of y.openings)x.id===t.id&&(x[g]=null);return qs(this.hass,w).get(t.id)?.[g]??null},s=g=>this.hass?.states[g]?.attributes.device_class,a=this.entityOptions(g=>g.startsWith("cover.")),l=i?this.entityOptions(g=>g.startsWith("cover.")||Cn(g)):a,c=this.entityOptions(g=>/^(sensor|number|input_number)\./.test(g)&&Number.isFinite(Number(this.hass?.states[g]?.state))),d=g=>g.startsWith("binary_sensor.")&&["door","window","opening","garage_door",""].includes(s(g)??""),p=this.entityOptions(g=>d(g)||Bt(g)&&Ys(this.hass?.states[g])!==null||i&&/^(switch|input_boolean)\./.test(g)),u=this.entityOptions(g=>{let w=this.hass?.states[g];return g.startsWith("binary_sensor.")?typeof w?.attributes.window_state=="string":Bt(g)&&(Ys(w)!==null||/handle|window/i.test(`${g} ${ht(this.hass,g)}`))}),h=this.entityOptions(d),f=g=>{let w=g===1,y=w?t.tilt:t.tilt2??null,x=w?t.contact:t.contact2,M=(w?t.sensor:t.sensor2)??(y&&y!=="none"?"contact_tilt":"contact"),I=$=>this.updateOpening(w?{contact:$}:{contact2:$==="none"?null:$});return m`<label class="fp3d-field fp3d-wide"
          >${this.t("sensor_kind")}
          <select
            ?disabled=${!e}
            @change=${$=>{let A=$.target.value,H=A==="contact_tilt"?{}:w?{tilt:null}:{tilt2:null};this.updateOpening({...w?{sensor:A}:{sensor2:A},...H})}}
          >
            ${["contact","handle","contact_tilt"].map($=>m`<option value=${$} ?selected=${$===M}>${this.t(`sensor_kind_${$}`)}</option>`)}
          </select></label
        >
        ${M==="handle"?this.entitySelect(this.t("handle_entity"),x,void 0,u,$=>I($==="none"?w?"none":null:$)):this.entitySelect(this.t("contact_entity"),x,w?o("contact"):void 0,h,I)}
        ${M==="contact_tilt"?this.entitySelect(this.t("tilt_entity"),y,void 0,p,$=>this.updateOpening(w?{tilt:$==="none"?null:$}:{tilt2:$==="none"?null:$})):b}
        ${w?m`${this.entitySelect(this.t("tilt_angle_entity"),t.tilt_angle??null,void 0,this.entityOptions($=>Bt($)),$=>this.updateOpening({tilt_angle:$==="none"?null:$}))}
            ${t.tilt_angle&&t.tilt_angle!=="none"?m`${this.num(this.t("tilt_angle_max"),t.tilt_max??15,$=>this.updateOpening({tilt_max:Math.min(90,Math.max(1,$))}),1,1)}
                ${this.num(this.t("tilt_angle_offset"),t.tilt_offset??0,$=>this.updateOpening({tilt_offset:$}),.5)}
                <label class="fp3d-check fp3d-wide"
                  ><input type="checkbox" .checked=${!!t.tilt_invert} ?disabled=${!e} @change=${$=>this.updateOpening({tilt_invert:$.target.checked})} />
                  ${this.t("tilt_angle_invert")}</label
                >`:b}`:b}`},_=uo(t),v=t.type==="door";return m`<section>
      <div class="fp3d-h3row"><h3>${this.t(`preset_${_}`)}</h3>${this.fixButton("opening",t.id)}</div>
      ${e?m`<div class="fp3d-presets" role="group" aria-label=${this.t("opening_type")}>
            ${Object.keys(ho).map(g=>m`<button class="fp3d-chip" aria-pressed=${g===_} @click=${()=>this.setOpeningPreset(t,g)}>${this.t(`preset_${g}`)}</button>`)}
          </div>`:b}
      ${e&&!i?m`<div class="fp3d-actions">
            <button class="fp3d-btn" title=${this.t("flip_hinge_hint")} @click=${()=>this.updateOpening({hinge:t.hinge==="left"?"right":"left"})}>
              ⇆ ${this.t(t.leaves===2?"flip_main_leaf":"flip_hinge")}
            </button>
            ${v||n&&t.sill<.1?m`<button class="fp3d-btn" title=${this.t("flip_swing_hint")} @click=${()=>this.updateOpening({swing:t.swing==="out"?"in":"out"})}>
                  ⇅ ${this.t("flip_swing")}
                </button>`:b}
          </div>`:b}
      <div class="fp3d-form">
        ${this.len(this.t("width"),t.width,g=>this.updateOpening({width:Math.max(.3,g)}),.01,.3)}
        ${this.len(this.t("opening_position"),t.offset,g=>this.updateOpening({offset:Math.max(0,g)}),.01,0)}
        ${n?this.len(this.t("sill"),t.sill,g=>this.updateOpening({sill:Math.max(0,g)}),.01,0):b}
        ${n?m`<label class="fp3d-check fp3d-wide" title=${this.t("top_hung_hint")}
              ><input type="checkbox" .checked=${!!t.top_hung} ?disabled=${!e} @change=${g=>this.updateOpening({top_hung:g.target.checked})} />
              ${this.t("top_hung")}</label
            >`:b}
        ${this.len(this.t("opening_height"),t.height,g=>this.updateOpening({height:Math.max(.3,g)}),.01,.3)}
        ${n&&this.isAdmin?m`<div class="fp3d-actions fp3d-wide">
              <button
                class="fp3d-btn"
                title=${this.t("cellar_window_hint")}
                @click=${()=>{let g=this.floor?.height??2.5;this.updateOpening({width:1,height:.5,sill:Math.max(0,Math.round((g-.75)*100)/100)})}}
              >
                ▭ ${this.t("cellar_window")}
              </button>
            </div>`:b}
        ${i?m`<label class="fp3d-field fp3d-wide"
              >${this.t("garage_kind")}
              <select ?disabled=${!e} @change=${g=>this.updateOpening({garage_kind:g.target.value==="tilt"?"tilt":null})}>
                <option value="sectional" ?selected=${t.garage_kind!=="tilt"}>${this.t("garage_sectional")}</option>
                <option value="tilt" ?selected=${t.garage_kind==="tilt"}>${this.t("garage_tilt")}</option>
              </select></label
            >`:this.renderStyleSelect(t)}
        ${n?m`<label class="fp3d-field fp3d-wide" title=${this.t("sill_board_hint")}
              >${this.t("sill_board")}
              <select ?disabled=${!e} @change=${g=>this.updateOpening({sill_board:g.target.value||"auto"})}>
                ${$l.map(g=>m`<option value=${g} ?selected=${(t.sill_board??"auto")===g}>${this.t(`sill_board_${g}`)}</option>`)}
              </select></label
            >`:b}
        ${this.renderSidelightFields(t)}
        <label class="fp3d-field fp3d-wide" title=${this.t("opening_mark_hint")}
          >${this.t("opening_mark")}
          <select ?disabled=${!this.isAdmin} @change=${g=>this.updateOpening({mark:g.target.value==="closed"?"closed":null})}>
            <option value="" ?selected=${t.mark!=="closed"}>${this.t("opening_mark_open")}</option>
            <option value="closed" ?selected=${t.mark==="closed"}>${this.t("opening_mark_closed")}</option>
          </select></label
        >
        ${i?b:m`<label class="fp3d-field fp3d-wide"
          >${this.t(t.leaves===2?"main_leaf":"hinge")}
          <select ?disabled=${!e} @change=${g=>this.updateOpening({hinge:g.target.value})}>
            <option value="left" ?selected=${t.hinge==="left"}>${this.t("hinge_left")}</option>
            <option value="right" ?selected=${t.hinge==="right"}>${this.t("hinge_right")}</option>
          </select></label
        >`}
        ${n||i||v?this.entitySelect(this.t(n?"cover_entity":"door_cover"),t.cover,o("cover"),i?l:a,g=>this.updateOpening({cover:g})):b}
        ${i&&Cn(t.cover)?m`<p class="fp3d-sub fp3d-wide">${this.t("garage_pulse_hint")}</p>`:b}
        ${(n||i||v)&&t.cover!=="none"&&(t.cover||o("cover"))?m`${Cn(t.cover)?b:this.entitySelect(this.t("cover_position_entity"),t.position??null,void 0,c,g=>this.updateOpening({position:g==="none"?null:g}))}
              ${t.position&&!Cn(t.cover)?m`<label class="fp3d-check fp3d-wide"
                    ><input
                      type="checkbox"
                      ?disabled=${!e}
                      .checked=${!!t.position_inverted}
                      @change=${g=>this.updateOpening({position_inverted:g.target.checked})}
                    />
                    ${this.t("cover_position_invert")}</label
                  >`:b}
              ${this.renderSlatInvert(t,t.cover&&t.cover!=="none"?t.cover:o("cover"))}
              ${i||Cn(t.cover)?b:m`<label class="fp3d-field fp3d-wide"
                    >${this.t("blind_side")}
                    <select ?disabled=${!e} @change=${g=>this.updateOpening({blind_side:g.target.value==="inside"?"inside":null})}>
                      <option value="outside" ?selected=${t.blind_side!=="inside"}>${this.t("blind_side_outside")}</option>
                      <option value="inside" ?selected=${t.blind_side==="inside"}>${this.t("blind_side_inside")}</option>
                    </select></label
                  >`}
              <label class="fp3d-check fp3d-wide" title=${this.t("cover_confirm_hint")}
                ><input type="checkbox" ?disabled=${!e} .checked=${!!t.confirm} @change=${g=>this.updateOpening({confirm:g.target.checked})} />
                ${this.t("device_confirm")}</label
              >`:b}
        ${n?m`${t.leaves===2?m`<h4 class="fp3d-lib-head fp3d-wide">${this.t("leaf_main")}</h4>`:b}
              ${f(1)} ${t.leaves===2?m`<h4 class="fp3d-lib-head fp3d-wide">${this.t("leaf_second")}</h4>${f(2)}`:b}
              ${t.sill<=.01?m`${this.entitySelect(this.t("door_lock"),t.lock??null,void 0,this.entityOptions(g=>g.startsWith("lock.")),g=>this.updateOpening({lock:g==="none"?null:g}))}
                  <p class="fp3d-sub fp3d-wide">${this.t("door_lock_hint")}</p>`:b}`:m`${this.entitySelect(this.t(t.leaves===2?"contact_main":"contact_entity"),t.contact,o("contact"),p,g=>this.updateOpening({contact:g}))}
              ${t.leaves===2&&!i?this.entitySelect(this.t("contact_second"),t.contact2,void 0,p,g=>this.updateOpening({contact2:g==="none"?null:g})):b}
              ${v?m`<label class="fp3d-check fp3d-wide" title=${this.t("door_shut_hint")}
                    ><input type="checkbox" .checked=${!!t.shut} ?disabled=${!e} @change=${g=>this.updateOpening({shut:g.target.checked})} />
                    ${this.t("door_shut")}</label
                  >
                  <label class="fp3d-field" title=${this.t("door_angle_hint")}
                    >${this.t("door_angle")}
                    <select
                      ?disabled=${!e}
                      @change=${g=>{let w=Number(g.target.value);this.updateOpening({open_angle:w>0?w:null})}}
                    >
                      <option value="0" ?selected=${!t.open_angle}>${this.t("door_angle_default")}</option>
                      ${[15,30,45,60,90].map(g=>m`<option value=${g} ?selected=${t.open_angle===g}>${g}°</option>`)}
                      ${t.open_angle&&![15,30,45,60,90].includes(t.open_angle)?m`<option value=${t.open_angle} selected>${t.open_angle}°</option>`:b}
                    </select></label
                  >
                  ${this.entitySelect(this.t("door_lock"),t.lock??null,void 0,this.entityOptions(g=>g.startsWith("lock.")),g=>this.updateOpening({lock:g==="none"?null:g}))}
                  <p class="fp3d-sub fp3d-wide">${this.t("door_lock_hint")}</p>`:b}`}
        ${t.contact!=="none"&&(t.contact||t.contact2||o("contact"))?m`<label class="fp3d-check fp3d-wide" title=${this.t("contact_invert_hint")}
              ><input type="checkbox" .checked=${!!t.contact_invert} ?disabled=${!e} @change=${g=>this.updateOpening({contact_invert:g.target.checked})} />
              ${this.t("contact_invert")}</label
            >`:b}
        ${this.floor&&nu(this._doc,this.floor,t)?m`<label class="fp3d-check fp3d-wide" title=${this.t("well_hint")}
                ><input type="checkbox" .checked=${t.well!==!1} ?disabled=${!e} @change=${g=>this.updateOpening({well:g.target.checked?void 0:!1})} />
                ${this.t("well")}</label
              >
              ${t.well!==!1?this.len(this.t("well_rim"),t.well_rim??0,g=>this.updateOpening({well_rim:Math.max(-.3,Math.min(1,g))||null}),.01,-.3):b}
              ${t.well!==!1?this.len(this.t("well_depth"),t.well_depth??Aa,g=>{let w=Math.round(Math.max(.2,Math.min(1.5,g))*100)/100;this.updateOpening({well_depth:w===Aa?null:w})},.05,.2):b}`:b}
        ${t.type==="window"?m`<label class="fp3d-check fp3d-wide" title=${this.t("rain_ignore_hint")}
              ><input type="checkbox" .checked=${!!t.rain_ignore} ?disabled=${!e} @change=${g=>this.updateOpening({rain_ignore:g.target.checked||void 0})} />
              ${this.t("rain_ignore")}</label
            >`:b}
      </div>
      <p class="fp3d-sub">${this.t(n?"opening_hint":i?"garage_hint":"door_hint")}</p>
      ${e?m`<div class="fp3d-actions"><button class="fp3d-btn fp3d-danger" @click=${()=>this.deleteOpening()}>${this.t("delete")}</button></div>`:b}
    </section>`}renderShowIf(t){let e=t.show_if??null,n=!!e?.entity,i=!n||Na(this.hass,t);return m`<div class="fp3d-showif ${n?i?"fp3d-showif-on":"fp3d-showif-off":""}">
      <div class="fp3d-showif-head">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></svg>
        <b>${this.t("show_if")}</b>
        ${n?m`<span class="fp3d-showif-badge">${i?this.t("show_if_now_on"):this.t("show_if_now_off")}</span>`:b}
      </div>
      <p class="fp3d-sub">${this.t("show_if_hint")}</p>
      <div class="fp3d-form">
        ${this.entitySelect(this.t("show_if_entity"),e?.entity??null,void 0,this.entityOptions(Gg),o=>this.updateFurniture({show_if:o&&o!=="none"?{entity:o,state:e?.state??null}:null}))}
        ${n?m`<label class="fp3d-field fp3d-wide"
              >${this.t("show_if_state")}
              <input
                type="text"
                maxlength="120"
                .value=${e.state??""}
                placeholder="on"
                ?disabled=${!this.isAdmin}
                @change=${o=>this.updateFurniture({show_if:{entity:e.entity,state:o.target.value.trim()||null}})}
            /></label>
            <p class="fp3d-sub fp3d-wide">${this.t("show_if_state_hint")}</p>`:b}
      </div>
    </div>`}renderFinish(t){let e=Zc(t.type,lt(t.type)??null),n=Ir.filter(c=>e.includes(c)||Rr(t,c));if(!n.length)return b;let i=this.isAdmin,o=this.hass?.language,s=(c,d)=>{let p={...t.finish??{},[c]:d};for(let u of Ir)p[u]||delete p[u];this.updateFurniture({finish:Object.keys(p).length?p:null})},a=()=>this.change(c=>{for(let d of c.floors)for(let p of d.furniture)p.type===t.type&&(p.finish=t.finish?{...t.finish}:null)}),l=this._doc.floors.reduce((c,d)=>c+d.furniture.filter(p=>p.type===t.type).length,0);return m`<details class="fp3d-finish" ?open=${!!t.finish}>
      <summary>🎨 ${re(o,"finish_title")}</summary>
      <p class="fp3d-sub">${re(o,"finish_hint")}</p>
      ${n.map(c=>{let d=Rr(t,c);return m`<div class="fp3d-finish-row">
          <span class="fp3d-finish-label">${re(o,`finish_${c}`)}</span>
          <button class="fp3d-swatch fp3d-swatch-own ${d?"":"on"}" title=${re(o,"finish_own")} aria-label=${re(o,"finish_own")} ?disabled=${!i} @click=${()=>s(c,null)}></button>
          ${Ar[c].map(p=>m`<button class="fp3d-swatch ${d?.toLowerCase()===p.hex?"on":""}" style="background:${p.hex}" title=${p.hex} aria-label=${p.id} ?disabled=${!i} @click=${()=>s(c,p.hex)}></button>`)}
          <input class="fp3d-swatch-pick" type="color" .value=${d??Ar[c][0].hex} ?disabled=${!i} title="#" @change=${p=>s(c,p.target.value)} />
        </div>`})}
      ${l>1&&i?m`<button class="fp3d-btn" @click=${a}>${re(o,"finish_all")} (${l})</button>`:b}
    </details>`}slotFilters=new Map;renderLiveSlots(t){let e=lt(t.type);if(!e||!jo(e))return b;let n=this.hass?.language??"en",i=[...new Set(e.parts.flatMap(s=>s.bind?[s.bind.slot]:[]))],o=e.slots?.length?e.slots:i.map(s=>({id:s,name:{en:s}}));return m`<details class="fp3d-finish" open>
      <summary>⚡ ${re(n,"live_title")}</summary>
      <p class="fp3d-sub">${re(n,"live_hint")}${o.length<=1?` ${re(n,"live_own")}`:""}</p>
      ${o.map(s=>{let a=s.domains?.length?s.domains:null,l=a?a.join(","):"*",c=this.slotFilters.get(l);c||(c=a?p=>a.includes(p.split(".")[0]):()=>!0,this.slotFilters.set(l,c));let d=s.name[n.split("-")[0]]??s.name.en??Object.values(s.name)[0]??s.id;return this.entitySelect(d,t.binds?.[s.id]??null,void 0,this.entityOptions(c),p=>{let u={...t.binds??{}};p&&p!=="none"?u[s.id]=p:delete u[s.id],this.updateFurniture({binds:Object.keys(u).length?u:null})})})}
    </details>`}renderFurnitureForm(t){if(this.selection().length>1)return this.renderBlockForm();let e=this.isAdmin;return m`<section>
      <div class="fp3d-h3row"><h3>${t.name||this.t("furniture")}</h3>${this.fixButton("furniture",t.id)}</div>
      ${t.group?m`<p class="fp3d-sub fp3d-block-note">▣ ${this.t("block_part")} <button class="fp3d-link" @click=${()=>{this._single=!1,this.requestUpdate()}}>${this.t("block_select")}</button></p>`:b}
      <div class="fp3d-form">
        <label class="fp3d-field fp3d-wide"
          >${this.t("furn_name")}
          <input type="text" maxlength="60" .value=${t.name??""} ?disabled=${!e} placeholder=${this.t(`furn_${t.type}`)===`furn_${t.type}`?"":this.t(`furn_${t.type}`)} @change=${n=>this.updateFurniture({name:n.target.value.trim()||null})} />
        </label>
        <label class="fp3d-field fp3d-wide" title=${this.t("aliases_hint")}
          >${this.t("aliases")}
          <input type="text" maxlength="240" .value=${(t.aliases??[]).join(", ")} ?disabled=${!e} placeholder=${this.t("aliases_placeholder")} @change=${n=>this.updateFurniture({aliases:lo(n.target.value)})}
        /></label>
        ${t.name?m`<label class="fp3d-check fp3d-wide"
              ><input type="checkbox" .checked=${!!t.show_name} ?disabled=${!e} @change=${n=>this.updateFurniture({show_name:n.target.checked||void 0})} />
              ${this.t("show_name")}</label
            >`:b}
        <label class="fp3d-field fp3d-wide"
          >${this.t("furniture_type")}
          <select ?disabled=${!e} @change=${n=>this.updateFurniture({type:n.target.value})}>
            ${this.typeChoices(t.type).map(n=>m`<option value=${n} ?selected=${n===t.type}>${this.t(`furn_${n}`)}</option>`)}
            ${(this.packs??[]).filter(n=>n.items.length).map(n=>m`<optgroup label=${Wt(n,this.hass?.language??"de")}>
                ${n.items.map(i=>{let o=Te(n.id,i.id);return m`<option value=${o} ?selected=${o===t.type}>${$e(i,this.hass?.language??"en")}</option>`})}
              </optgroup>`)}
            ${t.type.startsWith("pack:")&&!(this.packs??[]).some(n=>t.type.startsWith(`pack:${n.id}:`))?m`<option value=${t.type} selected>${Ce(this.hass,t.type)}</option>`:b}
          </select></label
        >
        ${this.len(this.t("x"),t.x,n=>this.updateFurniture({x:n}))} ${this.len(this.t("z"),t.z,n=>this.updateFurniture({z:n}))}
        ${Hn(t.type)?b:m`${this.len(this.t(t.type==="led_strip"?"strip_length":"width"),t.w,n=>this.updateFurniture({w:Math.max(.01,n)}),.01,.01)}
              ${this.len(this.t("depth"),t.d,n=>this.updateFurniture({d:Math.max(.01,n)}),.01,.01)}
              ${this.len(this.t(t.type==="led_strip"?"strip_thickness":"height_m"),t.h,n=>this.updateFurniture({h:Math.max(.005,n)}),.01,0)}`}
        ${this.num(this.t("rotation"),t.rotation,n=>this.updateFurniture({rotation:(n%360+360)%360}),1)}
        ${Kt(t.type)?b:m`<label class="fp3d-check" title=${this.t("furn_mirror_hint")}
              ><input type="checkbox" .checked=${!!t.mirror} ?disabled=${!e} @change=${n=>this.updateFurniture({mirror:n.target.checked})} />
              ${this.t("furn_mirror")}</label
            >`}
        ${t.type==="led_strip"?m`${this.num(this.t("strip_tilt"),t.tilt??0,n=>this.updateFurniture({tilt:Math.max(-90,Math.min(90,Math.round(n)))}),5)}
              ${t.upright?b:m`<span title=${this.t("strip_rise_hint")}>${this.num(this.t("strip_rise"),t.rise??0,n=>this.updateFurniture({rise:Math.max(-80,Math.min(80,Math.round(n)))||void 0}),5)}</span>`}
              <label class="fp3d-check" title=${this.t("strip_upright_hint")}
                ><input type="checkbox" .checked=${!!t.upright} ?disabled=${!e} @change=${n=>this.updateFurniture({upright:n.target.checked})} />
                ${this.t("strip_upright")}</label
              >`:b}
        ${ke(t)&&this.floor?m`${this.len(this.t("mount_height"),t.mount_y??Vt(this.floor,t),n=>this.updateFurniture({mount_y:Math.min(bs,Math.max(this.minMountY(t),n))}),.01,this.minMountY(t))}
              ${this.minMountY(t)<0&&(t.mount_y??0)<0?m`<p class="fp3d-sub fp3d-wide">${this.t("mount_below_hint")}</p>`:b}
              ${t.mount_y!=null?m`<button class="fp3d-btn fp3d-field-btn" ?disabled=${!e} @click=${()=>this.updateFurniture({mount_y:null})}>${this.t("height_auto")}</button>`:b}`:b}
      </div>
      ${this.renderFinish(t)} ${this.renderLiveSlots(t)}
      ${t.type==="stairs"?m`<p class="fp3d-sub">${this.t("stairs_hint")}</p>`:b}
      ${t.type==="stairs_u"?m`<p class="fp3d-sub">${this.t("stairs_u_hint")}</p>`:b}
      ${t.type==="stairwell"?m`<p class="fp3d-sub">${this.t("stairwell_hint")}</p>
            ${this.floor&&!this.floor.rooms.some(n=>n.points.length>=3&&(jc(Xt(t),n.points)||Pt(wr(n.points,Xt(t)))>.01))?m`<p class="fp3d-sub fp3d-pack-error">${this.t("stairwell_outside")}</p>`:b}`:b}
      ${t.type==="inverter"||t.type==="home_battery"?m`<div class="fp3d-form">
            <label class="fp3d-field fp3d-wide"
              >${this.t("furn_model")}
              <select ?disabled=${!e} @change=${n=>this.updateFurniture({variant:n.target.value||null})}>
                ${(t.type==="inverter"?["","slim","hybrid"]:["","wall","cube"]).map(n=>m`<option value=${n} ?selected=${(t.variant??"")===n}>${this.t(`${t.type==="inverter"?"inverter":"battery"}_${n||"std"}`)}</option>`)}
              </select></label
            >
          </div>`:b}
      ${t.type==="lamp_pendant"?m`<div class="fp3d-form">
            <label class="fp3d-field fp3d-wide"
              >${this.t("pendant_shape")}
              <select ?disabled=${!e} @change=${n=>this.updateFurniture({variant:n.target.value||null})}>
                ${["","globe","cone","drum"].map(n=>m`<option value=${n} ?selected=${(t.variant??"")===n}>${this.t(`pendant_${n||"shade"}`)}</option>`)}
              </select></label
            >
          </div>`:b}
      ${hn(t.type)?this.renderFurnitureLinks(t):Ug.has(t.type)?b:m`<div class="fp3d-form fp3d-links">${this.renderStateLinks(t)}</div>`} ${ql.has(t.type)?this.renderGangsForm(t):b} ${Jl.has(t.type)?this.renderTechForm(t):b} ${t.type==="parking"?this.renderParkingForm(t):b} ${t.type==="neon_sign"?this.renderSignForm(t):b} ${t.type==="waste_bin"||t.type==="mailbox"?this.renderHouseholdForm(t):this.renderHouseholdExtras(t)}
      ${this.renderShowIf(t)}
      ${this.renderModuleFurnitureFields(t)}
      ${t.type.startsWith("pack:mastershort.vehicles:")&&this.isAdmin?m`<section>
            <p class="fp3d-sub">${this.t("vehicle_to_spot_hint")}</p>
            <div class="fp3d-actions"><button class="fp3d-btn fp3d-primary" @click=${()=>this.vehicleToSpot(t)}>🅿 ${this.t("vehicle_to_spot")}</button></div>
          </section>`:b}
      ${e?m`<div class="fp3d-actions">
            <button class="fp3d-btn" @click=${()=>this.rotateFurniture(-90)}>${this.t("rotate_left")}</button>
            <button class="fp3d-btn" @click=${()=>this.rotateFurniture(90)}>${this.t("rotate_right")}</button>
            <button class="fp3d-btn" title=${this.t("wall_view_open")} @click=${()=>this.openWallViewFor(t)}>▦ ${this.t("wall_view")}</button>
            ${t.entity&&t.entity!=="none"&&t.type!=="parking"?m`<button class="fp3d-btn" title=${this.t("as_device_hint")} @click=${()=>this.furnitureToDevice(t)}>${this.t("as_device")}</button>`:b}
            <button class="fp3d-btn" @click=${()=>this.duplicateFurniture()}>${this.t("duplicate")}</button>
            <button class="fp3d-btn fp3d-danger" @click=${()=>this.deleteFurniture()}>${this.t("delete")}</button>
          </div>
          ${this.renderMultiToggle()}`:b}
    </section>`}setEnergy(t){let e=structuredClone(this._doc);e.energy={...e.energy,...t},this.setDoc(e)}async importEnergyPrefs(){if(!this.hass)return;let t;try{t=await this.hass.callWS({type:"energy/get_prefs"})}catch{this._energyNote=this.t("energy_import_failed");return}let e=lh(this.hass,t),n=0,i=a=>this._doc.floors.flatMap(l=>l.furniture).find(l=>l.type===a),o=(a,l,c)=>{if(!c)return;let d=i(a);if(!d&&this.floor&&(this.addEnergyDevice(a),d=i(a)),!d||d[l]&&d[l]!=="none")return;let p=d.id;this.change(u=>{let h=u.floors.flatMap(f=>f.furniture).find(f=>f.id===p);h&&(h[l]=c)}),n++};o("meter","power",e.grid),o("inverter","power",e.solar),o("home_battery","power",e.battery),o("home_battery","soc",e.battery_soc);let s=ah(t);for(let a of["gas","water"])s[a]&&!this._doc.energy[a]&&(this.setEnergy({[a]:s[a]}),n++);this.selectItem("furniture",null),this._energyNote=n?this.t("energy_import_done",{n}):this.t("energy_import_none")}renderEnergyBalance(){let t=this._doc.energy,e=this.isAdmin,n=(_,v)=>this.hass?.states[_]?.attributes[v],i=this.entityOptions(_=>this.isPowerSensor(_)),o=this.entityOptions(_=>Bt(_)&&n(_,"device_class")==="battery"),s=this.entityOptions(_=>Bt(_)&&(n(_,"device_class")==="monetary"||/\/(kWh|MWh)$/.test(n(_,"unit_of_measurement")??""))),a=_=>v=>this.setEnergy({[_]:v==="none"?null:v}),l=_=>this.entityOptions(v=>Bt(v)&&(n(v,"device_class")===_||/^(m³|m3|L|l|ft³|gal|CCF)$/.test(n(v,"unit_of_measurement")??""))),c=this.hass?mn(this.hass,this._doc.floors):new Map,d=ra(this._doc,_=>this.devicePower(_,c)),p=this.hass?ph(this.hass,this._doc,[],d):null,u=!!p&&(p.solar??0)<20,h=u&&p.grid!==null&&p.grid<-50,f=u&&p.battery!==null&&p.battery<-50&&(p.grid??0)<=0;return m`<section>
      <h3>⚖ ${this.t("energy_balance")}</h3>
      <p class="fp3d-sub">${this.t("energy_balance_hint")}</p>
      ${h?m`<p class="fp3d-sub fp3d-pack-error">${this.t("energy_sign_grid")} <button class="fp3d-btn" ?disabled=${!e} @click=${()=>this.setEnergy({grid_invert:!t.grid_invert})}>${this.t("energy_sign_flip")}</button></p>`:b}
      ${f?m`<p class="fp3d-sub fp3d-pack-error">${this.t("energy_sign_battery")} <button class="fp3d-btn" ?disabled=${!e} @click=${()=>this.setEnergy({battery_invert:!t.battery_invert})}>${this.t("energy_sign_flip")}</button></p>`:b}
      <div class="fp3d-form">
        ${this.entitySelect(this.t("energy_grid"),t.grid,d.grid,i,a("grid"))}
        <label class="fp3d-check fp3d-wide"
          ><input type="checkbox" .checked=${t.grid_invert} ?disabled=${!e} @change=${_=>this.setEnergy({grid_invert:_.target.checked})} />
          ${this.t("energy_invert")}</label
        >
        ${this.entitySelect(this.t("energy_solar_sensor"),t.solar,d.solar[0]??null,i,a("solar"))}
        ${this.entitySelect(this.t("energy_battery_sensor"),t.battery,d.battery[0]??null,i,a("battery"))}
        <label class="fp3d-check fp3d-wide"
          ><input type="checkbox" .checked=${t.battery_invert} ?disabled=${!e} @change=${_=>this.setEnergy({battery_invert:_.target.checked})} />
          ${this.t("energy_invert")}</label
        >
        ${this.entitySelect(this.t("energy_battery_soc"),t.battery_soc,d.soc[0]??null,o,a("battery_soc"))}
        ${this.entitySelect(this.t("energy_consumption_sensor"),t.consumption,null,i,a("consumption"))}
        ${this.entitySelect(this.t("energy_tariff_sensor"),t.tariff,void 0,s,a("tariff"))}
        ${this.entitySelect(this.t("energy_gas_meter"),t.gas??null,void 0,l("gas"),_=>this.setEnergy({gas:_==="none"?null:_}))}
        ${this.entitySelect(this.t("energy_water_meter"),t.water??null,void 0,l("water"),_=>this.setEnergy({water:_==="none"?null:_}))}
      </div>
      <p class="fp3d-sub">${this.t("energy_meters_hint")}</p>
      <div class="fp3d-actions">
        <button class="fp3d-btn" ?disabled=${!e||!this.hass} @click=${()=>this.importEnergyPrefs()}>${this.t("energy_import_prefs")}</button>
      </div>
      ${this._energyNote?m`<p class="fp3d-sub">${this._energyNote}</p>`:b}
      <p class="fp3d-sub">${this.t("energy_hint")}</p>
    </section>`}renderHeadroom(t){let e=t.elevation+t.height;if(!Cr(this._doc).some(o=>Fp(o,e)&&zp(o,t.elevation)))return b;let i={settings:this._doc.settings};return z`${[1.5,2].map(o=>Op(i,t.elevation,o).map(([s,a])=>{let[l,c]=this.toScreen(s),[d,p]=this.toScreen(a);return z`<line class="fp3d-headroom" x1=${l} y1=${c} x2=${d} y2=${p} />
          <text class="fp3d-headroom-label" x=${(l+d)/2} y=${(c+p)/2-4}>${this.m(o,1)}</text>`}))}`}renderFavorites(){let t=this._doc.settings.favorites??[],e=["scene","script","automation","button","input_button","switch","input_boolean","light","fan","cover","lock"],n=this.entityOptions(s=>e.includes(s.split(".")[0])&&!t.includes(s)),i=s=>this.change(a=>a.settings.favorites=s.length?s:void 0),o=(s,a)=>{let l=[...t],[c]=l.splice(s,1);l.splice(Math.max(0,Math.min(l.length,s+a)),0,c),i(l)};return m`<details class="fp3d-section">
      <summary>${this.t("favorites")}${t.length?m` <span class="fp3d-lib-count">${t.length}</span>`:b}</summary>
      <p class="fp3d-sub">${this.t("favorites_hint")}</p>
      ${t.map((s,a)=>m`<div class="fp3d-row fp3d-dev-row">
          <span class="fp3d-dev-name"><span>${ht(this.hass,s)}</span></span>
          <button class="fp3d-pin" title=${this.t("move_up")} ?disabled=${a===0} @click=${()=>o(a,-1)}>↑</button>
          <button class="fp3d-pin" title=${this.t("move_down")} ?disabled=${a===t.length-1} @click=${()=>o(a,1)}>↓</button>
          <button class="fp3d-pin" title=${this.t("delete")} @click=${()=>i(t.filter(l=>l!==s))}>✕</button>
        </div>`)}
      ${t.length<40?m`<div class="fp3d-form">
            ${this.entitySelect(this.t("favorites_add"),null,void 0,n,s=>{s&&s!=="none"&&!t.includes(s)&&i([...t,s])})}
          </div>`:b}
      ${this.renderOwnButtons()} ${this.renderMediaPresets()}
    </details>`}renderMediaPresets(){let t=this._doc.settings.media_presets??[],e=i=>this.change(o=>o.settings.media_presets=i.length?i:void 0),n=(i,o)=>e(t.map((s,a)=>a===i?{...s,...o}:s));return m`<h4>${this.t("presets")}</h4>
      <p class="fp3d-sub">${this.t("presets_hint")}</p>
      <datalist id="fp3d-preset-types">
        ${["music","url","playlist","SPOTIFY","AMAZON_MUSIC","TUNEIN","APPLE_MUSIC"].map(i=>m`<option value=${i}></option>`)}
      </datalist>
      ${t.map((i,o)=>m`<div class="fp3d-form fp3d-own-button">
          <label class="fp3d-field"
            >${this.t("own_button_label")}
            <input type="text" maxlength="60" .value=${i.label} @change=${s=>n(o,{label:s.target.value.trim()||"Radio"})}
          /></label>
          <label class="fp3d-field" title=${this.t("preset_type_hint")}
            >${this.t("preset_type")}
            <input type="text" list="fp3d-preset-types" .value=${i.type} @change=${s=>n(o,{type:s.target.value.trim()||"music"})}
          /></label>
          <label class="fp3d-field fp3d-wide" title=${this.t("preset_content_hint")}
            >${this.t("preset_content")}
            <input type="text" .value=${i.content} placeholder="https://… · spotify:playlist:… · Rock Antenne" @change=${s=>n(o,{content:s.target.value.trim()})}
          /></label>
          <div class="fp3d-actions fp3d-wide">
            <button class="fp3d-btn fp3d-danger" @click=${()=>e(t.filter((s,a)=>a!==o))}>${this.t("delete")}</button>
          </div>
        </div>`)}
      ${t.length<30?m`<div class="fp3d-actions">
            <button class="fp3d-btn" @click=${()=>e([...t,{id:q("preset"),label:"Radio",type:"music",content:""}])}>+ ${this.t("preset_add")}</button>
          </div>`:b}`}renderOwnButtons(){let t=this._doc.settings.buttons??[],e=o=>this.change(s=>s.settings.buttons=o.length?o:void 0),n=(o,s)=>e(t.map((a,l)=>l===o?{...a,...s}:a)),i={navigate:"/lovelace/rollos",more_info:"cover.wohnzimmer",service:"script.turn_on",fire_dom_event:""};return m`<h4>${this.t("own_buttons")}</h4>
      <p class="fp3d-sub">${this.t("own_buttons_hint")}</p>
      ${t.map((o,s)=>m`<div class="fp3d-form fp3d-own-button">
          <label class="fp3d-field"
            >${this.t("own_button_label")}
            <input type="text" maxlength="60" .value=${o.label} @change=${a=>n(s,{label:a.target.value.trim()||this.t("own_button_new")})}
          /></label>
          <label class="fp3d-field"
            >${this.t("own_button_action")}
            <select @change=${a=>n(s,{action:a.target.value})}>
              ${Sl.map(a=>m`<option value=${a} ?selected=${a===o.action}>${this.t(`own_action_${a}`)}</option>`)}
            </select></label
          >
          ${this.iconInput(o.icon??null,a=>n(s,{icon:a}))}
          ${o.action!=="fire_dom_event"?m`<label class="fp3d-field fp3d-wide"
                >${this.t(`own_target_${o.action}`)}
                <input type="text" .value=${o.target??""} placeholder=${i[o.action]} @change=${a=>n(s,{target:a.target.value.trim()||null})}
              /></label>`:b}
          ${o.action==="service"||o.action==="fire_dom_event"?m`<label class="fp3d-field fp3d-wide" title=${this.t("own_data_hint")}
                >${this.t("own_data")}
                <textarea
                  rows="4"
                  spellcheck="false"
                  placeholder=${o.action==="fire_dom_event"?'{"browser_mod": {"service": "browser_mod.popup", "data": {"title": "Rollos", "content": {"type": "custom:my-cover-card"}}}}':'{"entity_id": "script.party"}'}
                  .value=${o.data?JSON.stringify(o.data,null,1):""}
                  @change=${a=>{a.target.setCustomValidity("");let l=a.target.value.trim();if(!l)return n(s,{data:null});try{let c=JSON.parse(l);c&&typeof c=="object"&&!Array.isArray(c)&&n(s,{data:c})}catch{a.target.setCustomValidity(this.t("own_data_bad")),a.target.reportValidity()}}}
                ></textarea></label
              >`:b}
          <div class="fp3d-actions fp3d-wide">
            <button class="fp3d-btn" ?disabled=${s===0} @click=${()=>e([...t.slice(0,s-1),o,t[s-1],...t.slice(s+1)])}>↑</button>
            <button class="fp3d-btn fp3d-danger" @click=${()=>e(t.filter((a,l)=>l!==s))}>${this.t("delete")}</button>
          </div>
        </div>`)}
      ${t.length<20?m`<div class="fp3d-actions">
            <button class="fp3d-btn" @click=${()=>e([...t,{id:q("btn"),label:this.t("own_button_new"),action:"navigate",target:null}])}>+ ${this.t("own_button_add")}</button>
          </div>`:b}`}paneView(){let e=this.renderRoot.querySelector("fp3d-view3d")?.currentView();if(!e)return null;let n=e.target;return{theta:k(e.theta),phi:k(e.phi),radius:k(e.radius),...n?{target:{x:k(n.x),y:k(n.y),z:k(n.z)}}:{}}}rememberFloorView(){let t=this.paneView();if(!t){alert(this.t("floor_start_view_need_pane"));return}this.updateFloor({start_view:t})}rememberRoomView(){let t=this.paneView();if(!t){alert(this.t("room_start_view_need_pane"));return}this.updateRoom({start_view:t})}renderDirectorTriggers(t,e){if(!this.hass)return b;let i=t.triggers??[],o=a=>this.change(l=>l.settings.director={...l.settings.director??{},triggers:a.length?a:null}),s=kt("camera_cockpit");return m`<div class="fp3d-wide">
      <h4 class="fp3d-lib-head">${this.t("director_triggers")}</h4>
      <p class="fp3d-sub">${this.t("director_triggers_hint")}</p>
      ${i.map((a,l)=>m`<div class="fp3d-form">
          ${this.entitySelect(this.t("director_trigger_entity"),a.entity||null,void 0,this.entityOptions(c=>/^(event|binary_sensor|cover|lock|switch|input_boolean)\./.test(c)),c=>o(i.map((d,p)=>p===l?{...d,entity:c&&c!=="none"?c:""}:d).filter(d=>d.entity)))}
          ${this.entitySelect(this.t("director_doorbell_camera"),a.camera,void 0,this.entityOptions(c=>c.startsWith("camera.")&&e.includes(c)),c=>o(i.map((d,p)=>p===l?{...d,camera:c&&c!=="none"?c:null}:d)))}
          <button class="fp3d-btn" ?disabled=${!s} @click=${()=>o(i.filter((c,d)=>d!==l))}>✕ ${this.t("delete")}</button>
        </div>`)}
      ${i.length<20&&s?m`<div class="fp3d-form">
            ${this.entitySelect(this.t("director_trigger_add"),null,void 0,this.entityOptions(a=>/^(event|binary_sensor|cover|lock|switch|input_boolean)\./.test(a)),a=>{a&&a!=="none"&&o([...i,{entity:a,camera:null}])})}
          </div>`:b}
    </div>`}renderDirector(){let t=this.hass,e=this._doc.settings.director??{},n=p=>this.change(u=>u.settings.director={...u.settings.director??{},...p}),i=Pp(),o=[...new Set(this._doc.floors.flatMap(p=>p.placements.map(u=>u.entity_id)))],s=t?Ip(t):[],a=t?e.doorbell_entity??s[0]??null:null,l=t&&a?Ap(t,a,o):null,c=o.some(p=>p.startsWith("camera."))?b:m`<p class="fp3d-sub fp3d-wide">${this.t("director_no_camera")}</p>`,d=(p,u,h,f=!1)=>m`<label class="fp3d-check fp3d-wide"
        ><input type="checkbox" .checked=${u} ?disabled=${f} @change=${_=>h(_.target.checked)} /> ${this.t(p)}</label
      >`;return m`<details class="fp3d-section">
      <summary>🎬 ${this.t("director")}</summary>
      <p class="fp3d-sub">${this.t("director_hint")}</p>
      <div class="fp3d-form">
        ${d("director_here",i,p=>{Ep(p),this.dispatchEvent(new CustomEvent("director-here",{bubbles:!0,composed:!0})),this.requestUpdate()})}
        <p class="fp3d-sub fp3d-wide">${this.t("director_here_hint")}</p>
        ${d("director_doorbell",!!e.doorbell,p=>n({doorbell:p}))}
        ${e.doorbell&&t?m`${this.entitySelect(this.t("director_doorbell_entity"),e.doorbell_entity??null,s[0]??null,this.entityOptions(p=>p.startsWith("event.")||p.startsWith("binary_sensor.")),p=>n({doorbell_entity:p==="none"?null:p}))}
            ${this.entitySelect(this.t("director_doorbell_camera"),e.doorbell_camera??null,l,this.entityOptions(p=>p.startsWith("camera.")&&o.includes(p)),p=>n({doorbell_camera:p==="none"?null:p}))}
            ${c}
            ${!s.length&&!e.doorbell_entity?m`<p class="fp3d-sub fp3d-wide">${this.t("director_no_doorbell")}</p>`:b}`:b}
        <label class="fp3d-field fp3d-wide"
          >${this.t("director_motion")}
          <select @change=${p=>n({motion:p.target.value})}>
            ${["off","person","all"].map(p=>m`<option value=${p} ?selected=${(e.motion??"off")===p}>${this.t(`director_motion_${p}`)}</option>`)}
          </select></label
        >
        ${(e.motion??"off")!=="off"&&!e.doorbell?c:b}
        ${d("director_appliances",!!e.appliances,p=>n({appliances:p}))}
        ${d("director_alerts",!!e.alerts,p=>n({alerts:p}))}
        ${this.renderDirectorTriggers(e,o)}
        ${d("director_live",!!e.live,p=>n({live:p}))}
        <p class="fp3d-sub fp3d-wide">${this.t("director_live_hint")}</p>
        ${this.num(this.t("director_hold"),e.hold??Mp,p=>n({hold:Math.min(Sp,Math.max(Dr,Math.round(p)))}),5,Dr)}
      </div>
      <p class="fp3d-sub">${this.t("director_back_hint")}</p>
    </details>`}voicePipes=null;voicePipesAsked=!1;voiceSentences=null;voiceSentencesMsg=null;renderVoicePipeline(){let t=this.hass;if(!t)return b;this.voicePipesAsked||(this.voicePipesAsked=!0,uc(t).then(i=>{this.voiceSentences=i.sentences,this.requestUpdate()}).catch(()=>this.voiceSentences="off"),t.callWS({type:"assist_pipeline/pipeline/list"}).then(i=>{this.voicePipes=i.pipelines.map(o=>({id:o.id,name:o.name,stt:!!o.stt_engine})),this.requestUpdate()}).catch(()=>{}));let e=yp(),n=["distinct","all","off"];return m`<div class="fp3d-form">
      <label class="fp3d-field fp3d-wide"
        >${this.t("voice_sentences")}
        <select
          ?disabled=${!this.isAdmin||this.voiceSentences===null}
          @change=${i=>{let o=i.target.value;this.voiceSentences=o,this.voiceSentencesMsg=null,fc(t,o).then(s=>{s.kept?.length&&(this.voiceSentencesMsg=this.t("voice_sentences_kept",{langs:s.kept.join(", ")})),this.requestUpdate()}).catch(()=>{this.voiceSentencesMsg=this.t("voice_sentences_failed"),this.requestUpdate()})}}
        >
          ${n.map(i=>m`<option value=${i} ?selected=${(this.voiceSentences??"off")===i}>${this.t(`voice_sentences_${i}`)}</option>`)}
        </select></label
      >
      ${this.voiceSentencesMsg?m`<p class="fp3d-sub fp3d-wide fp3d-pack-error">${this.voiceSentencesMsg}</p>`:b}
      <p class="fp3d-sub fp3d-wide">${this.t("voice_sentences_hint")} ${this.t("voice_sentences_file")}</p>
      <label class="fp3d-field fp3d-wide"
        >${this.t("voice_pipeline")}
        <select
          @change=${i=>{$p(i.target.value||null),this.requestUpdate()}}
        >
          <option value="" ?selected=${!e}>${this.t("voice_pipeline_preferred")}</option>
          ${(this.voicePipes??[]).map(i=>m`<option value=${i.id} ?selected=${e===i.id} ?disabled=${!i.stt}>${i.name}${i.stt?"":` (${this.t("voice_pipeline_no_stt")})`}</option>`)}
        </select></label
      >
    </div>`}renderVoiceRoom(){let t=xp(),e=this._doc.floors.flatMap(i=>As(i).filter(o=>o.area_id).map(o=>({area:o.area_id,name:this._doc.floors.length>1?`${i.name} \xB7 ${o.name}`:o.name}))),n=t&&!e.some(i=>i.area===t)?this.hass?.areas?.[t]?.name??t:null;return m`<div class="fp3d-form">
        <label class="fp3d-field fp3d-wide"
          >${this.t("voice_room")}
          <select
            @change=${i=>{kp(i.target.value||null),this.requestUpdate()}}
          >
            <option value="" ?selected=${!t}>${this.t("voice_room_none")}</option>
            ${e.map(i=>m`<option value=${i.area} ?selected=${t===i.area}>${i.name}</option>`)}
            ${n?m`<option value=${t} selected>${n}</option>`:b}
          </select></label
        >
      </div>
      <p class="fp3d-sub">${this.t("voice_room_hint")}</p>`}renderVoice(){let t=_p(),e=[...this.t("voice_examples").split("|"),...Sh(this.hass?.language??"en")];return m`<details class="fp3d-section">
      <summary>🎙️ ${this.t("voice")}</summary>
      <p class="fp3d-sub">${this.t("voice_hint")}</p>
      <p class="fp3d-sub"><b>${this.t("voice_understands")}</b></p>
      <ul class="fp3d-voice-list">
        ${e.map(n=>m`<li>${n}</li>`)}
      </ul>
      <div class="fp3d-form">
        <label class="fp3d-check fp3d-wide"
          ><input
            type="checkbox"
            .checked=${t}
            @change=${n=>{bp(n.target.checked),this.dispatchEvent(new CustomEvent("voice-here",{bubbles:!0,composed:!0})),this.requestUpdate()}}
          />
          ${this.t("voice_here")}</label
        >
        <label class="fp3d-wide"
          >${this.t("screen_name")}
          <input
            type="text"
            .value=${vp()}
            placeholder=${this.t("screen_name_placeholder")}
            @change=${n=>{wp(n.target.value),this.dispatchEvent(new CustomEvent("voice-here",{bubbles:!0,composed:!0}))}}
          />
        </label>
      </div>
      <p class="fp3d-sub">${this.t("screen_name_hint")}</p>
      ${this.renderVoiceRoom()}
      ${this.renderVoicePipeline()}
      <p class="fp3d-sub">${this.t("voice_needs")}</p>
      <div class="fp3d-actions">
        <button class="fp3d-btn" @click=${()=>this.dispatchEvent(new CustomEvent("mic-probe",{bubbles:!0,composed:!0}))}>${this.t("director_mic_test")}</button>
      </div>
      <p class="fp3d-sub">${this.t("director_mic_hint")}</p>
    </details>`}renderPresenceSettings(){let t=Object.keys(this.hass?.states??{}).filter(i=>i.startsWith("person.")).sort(),e=i=>{let o=i.slice(7),s=this.entityOptions(l=>Bt(l)),a=l=>l.includes(o)&&/(area|room|raum|bermuda|espresense)/.test(l);return[...s.filter(l=>a(l.id)),...s.filter(l=>!a(l.id))]},n=(i,o)=>{let s=structuredClone(this._doc);s.presence=s.presence.filter(a=>a.person!==i),o&&o!=="none"&&s.presence.push({person:i,sensor:o}),this.setDoc(s)};return m`<details class="fp3d-section">
      <summary>${this.t("presence")}</summary>
      <div class="fp3d-form">
        ${t.length?t.map(i=>this.entitySelect(`${ht(this.hass,i)} \xB7 ${this.t("presence_sensor")}`,this._doc.presence.find(o=>o.person===i)?.sensor??null,void 0,e(i),o=>n(i,o))):m`<p class="fp3d-sub fp3d-wide">${this.t("no_persons")}</p>`}
      </div>
      <p class="fp3d-sub">${this.t("presence_hint")}</p>
    </details>`}renderStateLinks(t){return m`${this.entitySelect(this.t("furn_state_entity"),t.state_entity??null,void 0,this.entityOptions(e=>/^(binary_sensor|switch|input_boolean|light|fan|person|device_tracker|sensor)\./.test(e)),e=>this.updateFurniture(Gl(t,e)))}
              ${t.state_entity&&t.state_entity!=="none"?m`${this.entitySelect(this.t("furn_state_entity2"),t.state_entity2??null,void 0,this.entityOptions(e=>/^(binary_sensor|switch|input_boolean|light|fan|person|device_tracker|sensor)\./.test(e)),e=>this.updateFurniture({state_entity2:e==="none"?null:e}))}
                    ${t.state_entity2&&t.state_entity2!=="none"?m`<label class="fp3d-field"
                          >${this.t("furn_state_split")}
                          <select ?disabled=${!this.isAdmin} @change=${e=>this.updateFurniture({state_split:e.target.value==="top_bottom"?"top_bottom":"left_right"})}>
                            <option value="left_right" ?selected=${t.state_split!=="top_bottom"}>${this.t("furn_state_left_right")}</option>
                            <option value="top_bottom" ?selected=${t.state_split==="top_bottom"}>${this.t("furn_state_top_bottom")}</option>
                          </select></label
                        >`:b}`:b}
              <p class="fp3d-sub fp3d-wide">${this.t("furn_state_hint")}</p>`}setHousehold(t){let e=structuredClone(this._doc);e.settings.household={...e.settings.household??{},...t},this.setDoc(e)}renderSignForm(t){let e=this.isAdmin;return m`<div class="fp3d-form">
      <label class="fp3d-field fp3d-wide"
        >${this.t("sign_text")}
        <input type="text" maxlength="80" .value=${t.sign_text??""} placeholder="Neon" ?disabled=${!e}
          @change=${n=>this.updateFurniture({sign_text:n.target.value.trim()||null})} /></label>
      <label class="fp3d-field"
        >${this.t("sign_color")}
        <input type="color" .value=${t.sign_color??vd} ?disabled=${!e} @change=${n=>this.updateFurniture({sign_color:n.target.value})}
      /></label>
      <label class="fp3d-field fp3d-wide"
        >${this.t("sign_entity")}
        <fp3d-entity-picker
          .options=${this.entityOptions(()=>!0)}
          .value=${t.sign_entity??""}
          .placeholder=${this.t("entity_search")}
          ?disabled=${!e}
          @change=${n=>{n.stopPropagation(),this.updateFurniture({sign_entity:n.detail.value||null})}}
        ></fp3d-entity-picker></label>
      <p class="fp3d-sub fp3d-wide">${this.t("sign_hint")} ${this.t("sign_entity_hint")}</p>
    </div>`}renderHouseholdForm(t){let e=this.isAdmin,n=kt("household"),i=(l,c,d,p,u)=>m`<label class="fp3d-field fp3d-wide"
        >${l}
        <select ?disabled=${!e} @change=${h=>u(h.target.value)}>
          ${d.map(h=>m`<option value=${h} ?selected=${h===c}>${this.t(p(h))}</option>`)}
        </select></label
      >`;if(t.type==="waste_bin"){let l=rp(t),c=t.bin_kind??"rest",[d,p]=cp(t),u=this.entityOptions(h=>h.startsWith("calendar.")||h.startsWith("sensor."));return m`<div class="fp3d-form fp3d-links">
        ${i(this.t("bin_shape"),l,Fr,h=>`bin_shape_${h}`,h=>{let[f,_,v]=op[h];this.updateFurniture({variant:h==="bin240"?null:h,w:f,d:_,h:v})})}
        ${i(this.t("bin_kind"),c,ip,h=>`bin_kind_${h}`,h=>{let[f,_]=Or(h,dp());this.updateFurniture({bin_kind:h,bin_color:f,bin_lid:_===f?null:_})})}
        <label class="fp3d-field"
          >${this.t("bin_color")}
          <input type="color" .value=${d} ?disabled=${!e} @change=${h=>this.updateFurniture({bin_color:h.target.value})}
        /></label>
        <label class="fp3d-field"
          >${this.t("bin_lid")}
          <input type="color" .value=${p} ?disabled=${!e} @change=${h=>this.updateFurniture({bin_lid:h.target.value})}
        /></label>
        ${n?m`${this.entitySelect(this.t("bin_source"),t.bin_source??null,void 0,u,h=>this.updateFurniture({bin_source:h==="none"?null:h}))}
              <label class="fp3d-field fp3d-wide"
                >${this.t("bin_match")}
                <input type="text" .value=${t.bin_match??""} placeholder=${this.t(`bin_kind_${c}`)} ?disabled=${!e}
                  @change=${h=>this.updateFurniture({bin_match:h.target.value.trim()||null})} /></label>
              ${this.num(this.t("bin_from"),this._doc.settings.household?.bin_from??14,h=>this.setHousehold({bin_from:Math.max(0,Math.min(24,h))}),.5)}
              ${this.num(this.t("bin_until"),this._doc.settings.household?.bin_until??12,h=>this.setHousehold({bin_until:Math.max(0,Math.min(24,h))}),.5)}
              <p class="fp3d-sub fp3d-wide">${this.t("bin_hint")}</p>
              ${this.entitySelect(this.t("bin_out"),t.bin_out??null,void 0,this.entityOptions(h=>/^(input_boolean|switch|binary_sensor)\./.test(h)),h=>this.updateFurniture({bin_out:h==="none"?null:h}))}
              <p class="fp3d-sub fp3d-wide">${this.t("bin_out_hint")}</p>
              <label class="fp3d-check fp3d-wide"
                ><input type="checkbox" .checked=${!!this._doc.settings.household?.bin_next_only} ?disabled=${!e} @change=${h=>this.setHousehold({bin_next_only:h.target.checked||null})} />
                ${this.t("bin_next_only")}</label
              >
              <label class="fp3d-field"
                >${this.t("bin_days")}
                <input type="number" inputmode="numeric" min="0" max="60" step="1" placeholder=${this.t("bin_days_always")} .value=${this._doc.settings.household?.bin_days==null?"":String(this._doc.settings.household.bin_days)} ?disabled=${!e}
                  @change=${h=>{let f=parseInt(h.target.value,10);this.setHousehold({bin_days:Number.isFinite(f)?Math.max(0,Math.min(60,f)):null})}}
              /></label>
              <p class="fp3d-sub fp3d-wide">${this.t("bin_tags_hint")}</p>`:b}
      </div>`}let o=ap(t),s=this.entityOptions(l=>["binary_sensor.","input_boolean.","sensor.","counter.","input_number."].some(c=>l.startsWith(c))),a=this.entityOptions(l=>l.startsWith("binary_sensor."));return m`<div class="fp3d-form fp3d-links">
      ${i(this.t("mailbox_shape"),o,zr,l=>`mailbox_shape_${l}`,l=>{let[c,d,p]=sp[l];this.updateFurniture({variant:l==="wall"?null:l,w:c,d,h:p})})}
      ${n?m`${this.entitySelect(this.t("mailbox_entity"),typeof t.entity=="string"&&t.entity!=="none"?t.entity:null,void 0,s,l=>this.updateFurniture({entity:l??"none"}))}
            ${this.entitySelect(this.t("mailbox_door"),t.mailbox_door??null,void 0,a,l=>this.updateFurniture({mailbox_door:l==="none"?null:l}))}
            <p class="fp3d-sub fp3d-wide">${this.t("mailbox_hint")}</p>`:b}
    </div>`}wantImage(t){this._images[t]||this.wantedImages.has(t)||!this.hass||(this.wantedImages.add(t),Ho(this.hass,t).then(e=>this._images={...this._images,[t]:{url:e,aspect:1}},()=>{}))}wantedImages=new Set;async uploadImages(t,e){let n=t.target,i=[...n.files??[]];if(n.value="",!i.length)return;let o=[],s={...this._images};for(let a of i.slice(0,20)){let l=await createImageBitmap(a),c=Math.min(1,1024/Math.max(l.width,l.height)),d=document.createElement("canvas");d.width=Math.round(l.width*c),d.height=Math.round(l.height*c),d.getContext("2d").drawImage(l,0,0,d.width,d.height);let p=d.toDataURL(a.type==="image/png"?"image/png":"image/jpeg",.85),u=q("pic");await yi(this.hass,u,p),s[u]={url:p,aspect:d.height/d.width},o.push(u)}this._images=s,e(o)}renderHouseholdExtras(t){let e=t.type==="plant"||np(t.type),n=!!pp(t.type),i=t.type==="fridge"||t.type==="fridge_smart",o=hn(t.type);if(!e&&!o)return b;if(!kt("household"))return b;let s=this.entityOptions(d=>d.startsWith("sensor.")),a=this.entityOptions(d=>d.startsWith("binary_sensor.")),l=this.entityOptions(d=>["sensor.","binary_sensor.","input_boolean.","input_datetime.","input_number."].some(p=>d.startsWith(p))),c=d=>d==="none"?null:d;return m`<div class="fp3d-form fp3d-links">
      <p class="fp3d-sub fp3d-wide"><b>🏠 ${this.t("pro_name_household")}</b></p>
      ${e?m`${this.entitySelect(this.t("hh_moisture"),t.moisture??null,void 0,this.entityOptions(d=>d.startsWith("plant.")||d.startsWith("sensor.")),d=>this.updateFurniture({moisture:c(d)}))}
            ${this.num(this.t("hh_moisture_min"),t.moisture_min??20,d=>this.updateFurniture({moisture_min:Math.max(0,Math.min(100,Math.round(d)))}),1)}`:b}
      ${n?m`${this.entitySelect(this.t("hh_remaining"),t.remaining??null,void 0,s,d=>this.updateFurniture({remaining:c(d)}))}
            ${this.entitySelect(this.t("hh_door"),t.door_left??null,void 0,a,d=>this.updateFurniture({door_left:c(d)}))}
            <p class="fp3d-sub fp3d-wide">${this.t("hh_appliance_hint")}</p>`:b}
      ${i?m`${t.type==="fridge"?this.entitySelect(this.t("hh_fridge_door"),t.door_left??null,void 0,a,d=>this.updateFurniture({door_left:c(d)})):b}
            ${this.num(this.t("hh_door_alarm"),t.door_alarm??2,d=>this.updateFurniture({door_alarm:Math.max(.5,Math.min(120,d))}),.5)}`:b}
      ${o?m`${this.entitySelect(this.t("hh_service_entity"),t.service??null,void 0,l,d=>this.updateFurniture({service:c(d)}))}
            ${t.service&&t.service!=="none"?this.num(this.t("hh_service_min"),t.service_min??10,d=>this.updateFurniture({service_min:Math.max(0,d)}),1):b}
            ${t.service&&t.service!=="none"||t.service2&&t.service2!=="none"?this.entitySelect(this.t("hh_service2_entity"),t.service2??null,void 0,l,d=>this.updateFurniture({service2:c(d)})):b}
            ${t.service2&&t.service2!=="none"?this.num(this.t("hh_service2_min"),t.service2_min??10,d=>this.updateFurniture({service2_min:Math.max(0,d)}),1):b}
            <p class="fp3d-sub fp3d-wide">${this.t("hh_service_hint")}</p>`:b}
    </div>`}renderAwningFields(t){let e=this.isAdmin,n=this.entityOptions(s=>s.startsWith("sensor.")||s.startsWith("input_number.")||s.startsWith("number.")),i={arm:{w:3,d:2.5,y:2.3,pitch:null},drop:{w:2.4,d:1.2,y:2.3,pitch:20},vertical:{w:2,d:.2,y:2.3,pitch:null},pergola:{w:4,d:3.5,y:2.6,pitch:6},side:{w:3,d:.2,y:1.8,pitch:null}},o=t.variant??"arm";return m`<label class="fp3d-field fp3d-wide"
        >${this.t("awning_kind")}
        <select
          ?disabled=${!e}
          @change=${s=>{let a=s.target.value,l=i[a];this.updateFurniture({variant:a==="arm"?null:a,w:l.w,d:l.d,mount_y:l.y,awning_pitch:l.pitch})}}
        >
          ${Object.keys(i).map(s=>m`<option value=${s} ?selected=${o===s}>${this.t(`awning_kind_${s}`)}</option>`)}
        </select></label
      >
      <p class="fp3d-sub fp3d-wide">${this.t(`awning_kind_${o}_hint`)}</p>
      ${o==="vertical"||o==="side"?b:this.num(this.t("awning_pitch"),t.awning_pitch??12,s=>this.updateFurniture({awning_pitch:Math.max(0,Math.min(80,Math.round(s)))}),1)}
      ${this.num(this.t("awning_time"),t.awning_time??20,s=>this.updateFurniture({awning_time:Math.max(2,Math.min(300,Math.round(s)))}),1)}
      ${this.entitySelect(this.t("awning_position"),t.awning_position??null,void 0,n,s=>this.updateFurniture({awning_position:s==="none"?null:s}))}
      <label class="fp3d-check fp3d-wide"
        ><input type="checkbox" .checked=${t.awning_valance!==!1} ?disabled=${!e} @change=${s=>this.updateFurniture({awning_valance:s.target.checked})} />
        ${this.t("awning_valance")}</label
      >
      <label class="fp3d-check fp3d-wide" title=${this.t("awning_invert_hint")}
        ><input type="checkbox" .checked=${!!t.awning_invert} ?disabled=${!e} @change=${s=>this.updateFurniture({awning_invert:s.target.checked})} />
        ${this.t("awning_invert")}</label
      >
      <p class="fp3d-sub fp3d-wide">${this.t("awning_hint")}</p>`}renderMotionFields(t){let e=this.isAdmin,n=this.entityOptions(o=>o.startsWith("sensor.")||o.startsWith("input_number.")||o.startsWith("number.")),i=t.variant==="left"||t.variant==="right"?t.variant:"both";return m`${Ve(t.type)==="curtain"?m`<label class="fp3d-field fp3d-wide"
            >${this.t("curtain_side")}
            <select ?disabled=${!e} @change=${o=>{let s=o.target.value;this.updateFurniture({variant:s==="both"?null:s})}}>
              ${["both","left","right"].map(o=>m`<option value=${o} ?selected=${i===o}>${this.t(`curtain_side_${o}`)}</option>`)}
            </select></label
          >`:b}
      ${this.num(this.t("motor_time"),t.awning_time??20,o=>this.updateFurniture({awning_time:Math.max(2,Math.min(300,Math.round(o)))}),1)}
      ${this.entitySelect(this.t("awning_position"),t.awning_position??null,void 0,n,o=>this.updateFurniture({awning_position:o==="none"?null:o}))}
      <label class="fp3d-check fp3d-wide" title=${this.t("motor_invert_hint")}
        ><input type="checkbox" .checked=${!!t.awning_invert} ?disabled=${!e} @change=${o=>this.updateFurniture({awning_invert:o.target.checked})} />
        ${this.t("awning_invert")}</label
      >`}renderTechForm(t){if(!this.hass)return b;let e=this.isAdmin,n=t.type==="wifi_ap",i=["","wall"],o=l=>{let[c,d,p]=Xl[`${t.type}:${l}`];this.updateFurniture({variant:l||null,w:c,d,h:p,mount_y:null})},s=this.entityOptions(l=>l.startsWith("sensor.")),a=this.entityOptions(l=>(n?/^(binary_sensor|sensor|device_tracker|switch|button|update)\./:/^(water_heater|climate|switch|input_boolean|sensor)\./).test(l));return m`<div class="fp3d-form fp3d-links">
      <label class="fp3d-field"
        >${this.t("tech_mount")}
        <select ?disabled=${!e} @change=${l=>o(l.target.value)}>
          ${i.map(l=>m`<option value=${l} ?selected=${(t.variant??"")===l}>${this.t(`${t.type}_${l||"std"}`)}</option>`)}
        </select></label
      >
      ${this.entitySelect(this.t(n?"ap_status":"heater_entity"),typeof t.entity=="string"&&t.entity!=="none"?t.entity:null,void 0,a,l=>this.updateFurniture({entity:l&&l!=="none"?l:"none"}))}
      ${n?this.entitySelect(this.t("ap_clients_sensor"),t.clients??null,void 0,s,l=>this.updateFurniture({clients:l&&l!=="none"?l:null})):m`${this.entitySelect(this.t("heater_temp"),t.water_temp??null,void 0,s,l=>this.updateFurniture({water_temp:l&&l!=="none"?l:null}))}
            ${this.entitySelect(this.t("furn_power"),typeof t.power=="string"&&t.power!=="none"?t.power:null,void 0,this.entityOptions(l=>this.isPowerSensor(l)),l=>this.updateFurniture({power:l&&l!=="none"?l:"none"}))}`}
      <p class="fp3d-sub fp3d-wide">${this.t(n?"ap_hint":"heater_hint")}</p>
      <div class="fp3d-form">${this.markerSelect(t.marker??null,l=>this.updateFurniture({marker:l}))}${this.iconInput(t.icon,l=>this.updateFurniture({icon:l}))}</div>
    </div>`}renderGangsForm(t){if(!this.hass)return b;let e=this.isAdmin,n=Yl(t),i=t.type==="wall_socket",o=this.entityOptions(d=>/^(light|switch|input_boolean|fan)\./.test(d)),s=this.entityOptions(d=>this.isPowerSensor(d)),a=d=>this.updateFurniture({gangs:d.length>1||d[0]?.entity||d[0]?.power?d:null}),l=(d,p)=>a(n.map((u,h)=>h===d?{...u,...p}:u)),c=d=>{let p=Array.from({length:d},(u,h)=>n[h]??{entity:null});this.updateFurniture({gangs:d>1||p[0].entity||p[0].power?p:null,w:Ql(d)})};return m`<div class="fp3d-form fp3d-links">
      <label class="fp3d-field"
        >${this.t(i?"gang_count_socket":"gang_count_switch")}
        <select ?disabled=${!e} @change=${d=>c(Number(d.target.value))}>
          ${Array.from({length:co},(d,p)=>p+1).map(d=>m`<option value=${d} ?selected=${n.length===d}>${d}</option>`)}
        </select></label
      >
      ${i?m`<label class="fp3d-field"
            >${this.t("socket_kind")}
            <select ?disabled=${!e} @change=${d=>this.updateFurniture({variant:d.target.value||null})}>
              ${["","outdoor"].map(d=>m`<option value=${d} ?selected=${(t.variant??"")===d}>${this.t(d?"socket_outdoor":"socket_indoor")}</option>`)}
            </select></label
          >`:b}
      ${n.map((d,p)=>m`${this.entitySelect(`${this.t(i?"gang_socket":"gang_switch")}${n.length>1?` ${p+1}`:""}`,d.entity,void 0,o,u=>l(p,{entity:u&&u!=="none"?u:null}))}
        ${i?this.entitySelect(`${this.t("furn_power")}${n.length>1?` ${p+1}`:""}`,d.power??null,void 0,s,u=>l(p,{power:u&&u!=="none"?u:null})):b}`)}
      <p class="fp3d-sub fp3d-wide">${this.t(i?"gang_socket_hint":"gang_switch_hint")}</p>
      <label class="fp3d-check fp3d-wide" title=${this.t("device_confirm_hint")}
        ><input type="checkbox" .checked=${!!t.confirm} ?disabled=${!e} @change=${d=>this.updateFurniture({confirm:d.target.checked})} />
        ${this.t("device_confirm")}</label
      >
      <div class="fp3d-form">${this.markerSelect(t.marker??null,d=>this.updateFurniture({marker:d}))}${this.iconInput(t.icon,d=>this.updateFurniture({icon:d}))}</div>
    </div>`}renderFurnitureLinks(t){if(!this.hass)return b;let e=this.hass,n=p=>{let u=structuredClone(this._doc.floors);for(let h of u)for(let f of h.furniture)f.id===t.id&&(f[p]=null);return mn(e,u).get(t.id)?.[p]??null},i=Wn(t.type),o=i&&(!he(t.type)||Ji(t.type)),s=Kt(t.type),a=Ia(t),l=this.entityOptions(tu(e,t)),c=this.entityOptions(p=>this.isPowerSensor(p)),d=t.type==="fridge_smart"?this.entityOptions(p=>p.startsWith("binary_sensor.")):[];return m`<div class="fp3d-form fp3d-links">
        ${t.type==="grid_point"?m`<p class="fp3d-sub fp3d-wide">${this.t("grid_point_hint")}</p>`:this.entitySelect(this.t(s?"furn_entity_light":Ve(t.type)?"motor_cover":o?"furn_entity_tv":t.type==="awning"?"awning_cover":t.type==="radiator"||t.type==="ac_unit"?"furn_entity_climate":ye(t.type)?"furn_entity_vacuum":"furn_entity"),t.entity??null,n("entity"),l,p=>a&&p?.startsWith("camera.")?this.furnitureToCameraLook(t,p):this.updateFurniture({entity:p}))}
        ${t.type==="lamp_fan"||s&&al(lt(t.type))?m`${this.entitySelect(this.t("fan_entity"),t.fan??null,void 0,this.entityOptions(p=>p.startsWith("fan.")),p=>this.updateFurniture({fan:p&&p!=="none"?p:null}))}
              <p class="fp3d-sub fp3d-wide">${this.t("fan_hint")}</p>`:b}
        ${t.type==="radiator"?m`${this.entitySelect(this.t("heat_sensor"),t.heat_sensor??null,void 0,this.entityOptions(p=>/^(binary_sensor|sensor|switch|input_boolean|number)\./.test(p)),p=>this.updateFurniture({heat_sensor:p&&p!=="none"?p:null}))}
              <p class="fp3d-sub fp3d-wide">${this.t("heat_sensor_hint")}</p>`:b}
        ${t.type==="awning"?this.renderAwningFields(t):Ve(t.type)?this.renderMotionFields(t):b}
        ${!s&&!Fe.includes(t.type)&&!vo(t.type)?this.renderStateLinks(t):b}
        ${s&&t.entity&&t.entity!=="none"?m`${this.entitySelect(this.t("furn_color_entity"),t.color_entity??null,void 0,this.entityOptions(p=>p.startsWith("light.")&&p!==t.entity),p=>this.updateFurniture({color_entity:p==="none"?null:p}))}
              <p class="fp3d-sub fp3d-wide">${this.t("furn_color_entity_hint")}</p>`:b}
        ${s?this.glowScaleField(t.glow_scale,p=>this.updateFurniture({glow_scale:p})):b}
        ${s?m`<label class="fp3d-check fp3d-wide" title=${this.t("furn_glow_color_hint")}
                ><input type="checkbox" .checked=${!!t.glow_color} ?disabled=${!this.isAdmin} @change=${p=>this.updateFurniture({glow_color:p.target.checked?"#ffd9a0":null})} />
                ${this.t("furn_glow_color")}</label
              >
              ${t.glow_color?m`<label class="fp3d-field"
                      >${this.t("furn_only_color_pick")}
                      <input type="color" .value=${t.glow_color} ?disabled=${!this.isAdmin} @change=${p=>this.updateFurniture({glow_color:p.target.value})} /></label>
                    <p class="fp3d-sub fp3d-wide">${this.t("furn_glow_color_hint")}</p>`:b}`:b}
        ${s&&t.entity&&t.entity!=="none"?m`<label class="fp3d-check fp3d-wide" title=${this.t("furn_only_color_hint")}
                ><input type="checkbox" .checked=${!!t.only_color} ?disabled=${!this.isAdmin} @change=${p=>this.updateFurniture({only_color:p.target.checked?"#ffd400":null})} />
                ${this.t("furn_only_color")}</label
              >
              ${t.only_color?m`<label class="fp3d-field"
                      >${this.t("furn_only_color_pick")}
                      <input type="color" .value=${t.only_color} ?disabled=${!this.isAdmin} @change=${p=>this.updateFurniture({only_color:p.target.value})} /></label>
                    <p class="fp3d-sub fp3d-wide">${this.t("furn_only_color_hint")}</p>`:b}`:b}
        ${Xa(t.type)?m`${this.entitySelect(this.t("furn_meter_reading"),t.extra??null,void 0,this.entityOptions(p=>p.startsWith("sensor.")&&(["gas","water","volume"].includes(String(e.states[p]?.attributes.device_class??""))||/^(m³|m3|L|l|ft³|gal|CCF)$/.test(String(e.states[p]?.attributes.unit_of_measurement??"")))),p=>this.updateFurniture({extra:p==="none"?null:p}))}`:b}
        ${s||t.type==="grid_point"||Xa(t.type)?b:this.entitySelect(this.t(t.type==="meter"?"energy_grid":t.type==="inverter"?"energy_solar_sensor":t.type==="home_battery"?"energy_battery_sensor":"furn_power"),t.power??null,n("power"),c,p=>this.updateFurniture({power:p}))}
        ${t.type==="inverter"?m`<p class="fp3d-sub fp3d-wide">${this.t("inverter_power_hint")}</p>`:b}
        ${!s&&t.power&&t.power!=="none"&&!Fe.includes(t.type)?m`<label class="fp3d-field" title=${this.t("furn_run_w_hint")}
              >${this.t("furn_run_w")}
              <input
                type="number"
                min="1"
                max="5000"
                step="5"
                placeholder="10"
                .value=${t.run_w?String(t.run_w):""}
                ?disabled=${!this.isAdmin}
                @change=${p=>{let u=Number(p.target.value);this.updateFurniture({run_w:u>0?Math.min(5e3,Math.round(u)):null})}}
            /></label>`:b}
        ${kt("energy_pro")&&!s&&!["grid_point","meter","inverter","home_battery"].includes(t.type)?m`<label class="fp3d-check fp3d-wide" title=${this.t("furn_holo_hint")}
              ><input type="checkbox" .checked=${!!t.holo} ?disabled=${!this.isAdmin} @change=${p=>this.updateFurniture({holo:p.target.checked})} />
              ${this.t("furn_holo")}</label
            >`:kt("energy_pro")&&t.type==="inverter"?m`<label class="fp3d-check fp3d-wide" title=${this.t("furn_plant_card_hint")}
                ><input type="checkbox" .checked=${t.plant_card!==!1} ?disabled=${!this.isAdmin} @change=${p=>this.updateFurniture({plant_card:p.target.checked?void 0:!1})} />
                ${this.t("furn_plant_card")}</label
              >
              ${t.plant_card!==!1?m`${this.len(this.t("holo_right"),t.plant_right??0,p=>this.updateFurniture({plant_right:Math.min(30,Math.max(-30,k(p)))||void 0}),.25)}
                  ${this.len(this.t("holo_up"),t.plant_up??0,p=>this.updateFurniture({plant_up:Math.min(30,Math.max(-30,k(p)))||void 0}),.25)}`:b}
              <label class="fp3d-check fp3d-wide" title=${this.t("furn_cable_to_grid_hint")}
                ><input type="checkbox" .checked=${t.cable_to==="grid"} ?disabled=${!this.isAdmin} @change=${p=>this.updateFurniture({cable_to:p.target.checked?"grid":void 0})} />
                ${this.t("furn_cable_to_grid")}</label
              >`:b}
      </div>
      ${t.type==="meter"?m`<div class="fp3d-form fp3d-links">
            ${this.entitySelect(this.t("furn_export"),t.export??null,void 0,c,p=>this.updateFurniture({export:p==="none"?null:p}))}
            <p class="fp3d-sub fp3d-wide">${this.t("furn_export_hint")}</p>
          </div>`:b}
      ${t.type==="inverter"&&(this._doc.settings.roof.solar??[]).length?(()=>{let p=(this._doc.settings.roof.strings??[]).filter(u=>u.inverter===t.id).map(u=>u.name);return m`<p class="fp3d-sub fp3d-wide">${p.length?this.t("inverter_strings",{names:p.join(", ")}):this.t("inverter_strings_none")}</p>`})():b}
      ${t.type==="home_battery"?m`<div class="fp3d-form fp3d-links">
            ${this.entitySelect(this.t("furn_soc"),t.soc??null,void 0,this.entityOptions(p=>Bt(p)&&(e.states[p]?.attributes.device_class==="battery"||e.states[p]?.attributes.unit_of_measurement==="%")),p=>this.updateFurniture({soc:p==="none"?null:p}))}
            ${this.entitySelect(this.t("furn_charge"),t.charge??null,void 0,c,p=>this.updateFurniture({charge:p==="none"?null:p}))}
            <p class="fp3d-sub fp3d-wide">${this.t("furn_charge_hint")}</p>
          </div>`:b}
      ${t.type==="wallbox"?m`<div class="fp3d-form fp3d-links">
            ${this.entitySelect(this.t("furn_wallbox_status"),t.status??null,void 0,this.entityOptions(p=>tl(p)||Bt(p)),p=>this.updateFurniture({status:p==="none"?null:p}))}
          </div>`:b}
      ${!s&&!Xa(t.type)?this.entitySelect(this.t("furn_extra"),t.extra??null,void 0,this.entityOptions(p=>p.startsWith("sensor.")),p=>this.updateFurniture({extra:p==="none"?null:p})):b}
      ${!s||t.entity?m`<label class="fp3d-check fp3d-wide" title=${this.t("device_confirm_hint")}
            ><input type="checkbox" .checked=${!!t.confirm} ?disabled=${!this.isAdmin} @change=${p=>this.updateFurniture({confirm:p.target.checked})} />
            ${this.t("device_confirm")}</label
          >
          <div class="fp3d-form">${this.markerSelect(t.marker??null,p=>this.updateFurniture({marker:p}))}${this.iconInput(t.icon,p=>this.updateFurniture({icon:p}))}</div>`:b}
      ${ye(t.type)?m`<div class="fp3d-form fp3d-links">
            ${this.entitySelect(this.t("furn_robot_room"),t.room_sensor??null,bd(e,mn(e,this._doc.floors).get(t.id)?.entity??null,null),this.entityOptions(p=>Bt(p)),p=>this.updateFurniture({room_sensor:p}))}
          </div>`:b}
      ${t.type==="fridge_smart"?m`<div class="fp3d-form fp3d-links">
              ${this.entitySelect(this.t("furn_door_left"),t.door_left??null,void 0,d,p=>this.updateFurniture({door_left:p}))}
              ${this.entitySelect(this.t("furn_door_right"),t.door_right??null,void 0,d,p=>this.updateFurniture({door_right:p}))}
            </div>
            <p class="fp3d-sub">${this.t("fridge_hint")}</p>`:b}
      ${vo(t.type)?this.renderPictureRules(t):b}
      <p class="fp3d-sub">${this.t(s?t.type==="lamp_pendant"?"lamp_hint_pendant":"lamp_hint":i?"furn_links_hint_tv":ye(t.type)?"robot_hint":"furn_links_hint")}</p>`}renderParkingForm(t){let e=this.isAdmin,n=this.hass?.language??"en",i=(this.packs??[]).flatMap(w=>w.items.filter(y=>y.vehicle).map(y=>({id:Te(w.id,y.id),label:`${$e(y,n)} \xB7 ${Wt(w,n)}`}))),o=w=>w.startsWith("device_tracker.")?this.hass?.states[w]?.attributes.source_type==="router"?2:0:1,s=this.entityOptions(w=>/^(binary_sensor|device_tracker|input_boolean|switch|sensor)\./.test(w)).sort((w,y)=>o(w.id)-o(y.id)),a=this.entityOptions(w=>/^(sensor|input_select|select|input_text)\./.test(w)),l=t.type_entity?this.hass?.states[t.type_entity]:void 0,c=Array.isArray(l?.attributes.options)?l.attributes.options:[],d=t.types??[],p=w=>this.updateFurniture({types:w}),u=(w,y)=>m`<select ?disabled=${!e} @change=${x=>y(x.target.value||null)}>
        <option value="" ?selected=${!w}>${this.t("parking_vehicle_none")}</option>
        ${i.map(x=>m`<option value=${x.id} ?selected=${x.id===w}>${x.label}</option>`)}
      </select>`,h=this.floor,f=h?.rooms.find(w=>w.points.length>=3&&B([t.x,t.z],w.points)),_=t.vehicle?lt(t.vehicle):void 0,v=_?_.size[2]*(t.scale??1):0,g=!!f&&!!h&&v>h.height+1e-6;return m`<div class="fp3d-form fp3d-links">
        ${this.entitySelect(this.t("parking_entity"),t.entity??null,void 0,s,w=>this.updateFurniture({entity:w==="none"?null:w}))}
        <label class="fp3d-field fp3d-wide">${this.t("parking_vehicle")} ${u(t.vehicle??null,w=>this.updateFurniture({vehicle:w}))}</label>
        ${i.length?b:m`<p class="fp3d-sub fp3d-wide">${this.t("parking_no_pack")}</p>`}
        ${this.num(this.t("parking_scale"),Math.round((t.scale??1)*100),w=>this.updateFurniture({scale:Math.min(150,Math.max(30,w))/100}),5,30)}
        ${this.entitySelect(this.t("parking_type_entity"),t.type_entity??null,void 0,a,w=>this.updateFurniture({type_entity:w==="none"?null:w}))}
        ${t.type_entity?m`<div class="fp3d-wide">
              <div class="fp3d-sub">${this.t("parking_types")}</div>
              ${d.map((w,y)=>m`<div class="fp3d-parking-row">
                  <input
                    type="text"
                    list="fp3d-parking-states"
                    placeholder=${this.t("parking_type_state")}
                    .value=${w.state}
                    ?disabled=${!e}
                    @change=${x=>p(d.map((M,I)=>I===y?{...M,state:x.target.value}:M))}
                  />
                  ${u(w.vehicle,x=>p(d.map((M,I)=>I===y?{...M,vehicle:x??""}:M)))}
                  <button class="fp3d-btn" ?disabled=${!e} title=${this.t("delete")} @click=${()=>p(d.filter((x,M)=>M!==y))}>✕</button>
                </div>`)}
              <datalist id="fp3d-parking-states">${c.map(w=>m`<option value=${w}></option>`)}</datalist>
              ${e?m`<button class="fp3d-btn" @click=${()=>p([...d,{state:c[d.length]??"",vehicle:i[0]?.id??""}])}>${this.t("parking_add_type")}</button>`:b}
            </div>`:b}
      </div>
      ${g?m`<p class="fp3d-sub fp3d-warn">${this.t("parking_too_tall",{car:Jt(this.hass,v,2),room:Jt(this.hass,h.height,2)})}</p>`:b}
      <p class="fp3d-sub">${this.t("parking_hint")}</p>
      ${this.renderCarForm(t)}`}renderCarForm(t){if(!kt("auto_pro"))return b;if(!this.hass)return b;let e=this.hass,n=t.car??{},i=_d(e,{entity:t.entity,car:{device:n.device}}),o=l=>this.updateFurniture({car:{...n,...l}}),s=this.entityOptions(l=>/^(sensor|binary_sensor|lock|climate|switch|device_tracker|number|select|input_number|input_boolean)\./.test(l)),a=(l,c,d)=>this.entitySelect(this.t(c),n[l]??null,i[l],d,p=>o({[l]:p==="none"?"none":p}));return m`<section>
      <h3>🚗 ${this.t("pro_name_auto_pro")}</h3>
      <p class="fp3d-sub">${this.t("car_hint")}</p>
      <div class="fp3d-form fp3d-links">
        ${this.entitySelect(this.t("car_device"),n.device??null,void 0,s,l=>o({device:l==="none"?null:l}))}
        ${a("soc","car_soc",this.entityOptions(l=>Bt(l)))}
        ${a("range","car_range",this.entityOptions(l=>Bt(l)))}
        ${a("charging","car_charging",this.entityOptions(l=>/^(sensor|binary_sensor|switch|input_boolean|input_number|number)\./.test(l)))}
        ${a("plugged","car_plugged",this.entityOptions(l=>tl(l)))}
        ${a("lock","car_lock",this.entityOptions(l=>/^(lock|binary_sensor|sensor|input_boolean|switch)\./.test(l)))}
        ${a("climate","car_climate",this.entityOptions(l=>/^(climate|switch|binary_sensor|input_boolean)\./.test(l)))}
        ${a("tracker","car_tracker",this.entityOptions(l=>l.startsWith("device_tracker.")))}
      </div>
    </section>`}storedPictures(){let t=[];for(let e of this._doc.floors)for(let n of e.furniture)for(let i of n.pictures??[])i.image&&!/^https?:\/\//.test(i.image)&&!i.image.startsWith("camera:")&&!t.includes(i.image)&&t.push(i.image);return t}renderPictureRules(t){let e=this.isAdmin,n=t.pictures??[];if(!kt("screens"))return b;let i=g=>this.updateFurniture({pictures:g}),o=this.entityOptions(()=>!0),s=g=>["string","number","boolean"].includes(typeof g),a=g=>Object.entries(this.hass?.states[g]?.attributes??{}).filter(([w,y])=>s(y)&&w!=="friendly_name"&&w!=="icon").map(([w])=>w),l=(g,w)=>{let y=this.hass?.states[g];return y?String((w?y.attributes[w]:y.state)??""):""},c=(g,w)=>{let y=this.hass?.states[g],x=!w&&Array.isArray(y?.attributes.options)?y.attributes.options:[];return x.length?x:[l(g,w)]},d=g=>`${g.entity}\0${g.attribute??""}`,p=[];n.forEach((g,w)=>{let y=p.find(x=>d(x)===d(g));y?y.rows.push(w):p.push({entity:g.entity,attribute:g.attribute??null,rows:[w]})});let u=(g,w)=>i(n.map((y,x)=>g.rows.includes(x)?{...y,...w}:y)),h=(g,w)=>i(n.map((y,x)=>x===g?{...y,...w}:y)),f=this.storedPictures(),_=this.entityOptions(g=>g.startsWith("camera.")),v=g=>g.image.startsWith("camera:")?g.image.slice(7):null;return m`<div class="fp3d-wide">
      <div class="fp3d-sub">${this.t("screen_pictures")}</div>
      ${n.length?m`<label class="fp3d-field fp3d-wide"
            >${this.t("screen_bg")}
            <select ?disabled=${!e} @change=${g=>this.updateFurniture({screen_bg:g.target.value})}>
              <option value="black" ?selected=${(t.screen_bg??"black")==="black"}>${this.t("screen_bg_black")}</option>
              <option value="white" ?selected=${t.screen_bg==="white"}>${this.t("screen_bg_white")}</option>
            </select></label
          >`:b}
      ${p.map(g=>m`<div class="fp3d-picture-group">
          <fp3d-entity-picker
            .options=${o}
            .value=${g.entity}
            .placeholder=${this.t("entity_search")}
            ?disabled=${!e}
            @change=${w=>{w.stopPropagation(),u(g,{entity:w.detail.value})}}
          ></fp3d-entity-picker>
          <select
            ?disabled=${!e}
            title=${this.t("picture_attribute")}
            @change=${w=>{let y=w.target.value||null,x=l(g.entity,y);i(n.map((M,I)=>g.rows.includes(I)?{...M,attribute:y,state:g.rows[0]===I?x:M.state}:M))}}
          >
            <option value="" ?selected=${!g.attribute}>${this.t("picture_state_of")}</option>
            ${a(g.entity).map(w=>m`<option value=${w} ?selected=${w===g.attribute}>${w}</option>`)}
          </select>
          <span class="fp3d-sub fp3d-rule-now">${this.t("picture_current",{value:l(g.entity,g.attribute)||"\u2013"})}</span>
          ${g.rows.map(w=>{let y=n[w],x=!!this.hass&&md(this.hass,y);return m`<div class="fp3d-picture-row ${x?"fp3d-rule-hit":""}">
              <input
                type="text"
                list="fp3d-picture-states-${w}"
                placeholder=${this.t("picture_state")}
                .value=${y.state}
                ?disabled=${!e}
                @change=${M=>h(w,{state:M.target.value})}
              />
              <datalist id="fp3d-picture-states-${w}"><option value="*"></option>${c(g.entity,g.attribute).map(M=>m`<option value=${M}></option>`)}</datalist>
              ${this._images[y.image]?m`<img class="fp3d-picture-thumb" src=${this._images[y.image].url} alt="" /> `:b}
              ${v(y)&&this.hass?.states[v(y)]?.attributes.entity_picture?m`<img class="fp3d-picture-thumb" src=${String(this.hass.states[v(y)].attributes.entity_picture)} alt="" />`:b}
              <label class="fp3d-btn fp3d-picture-pick">
                ${y.image?this.t("picture_change"):this.t("picture_pick")}
                <input type="file" accept="image/*" hidden ?disabled=${!e} @change=${M=>{this.uploadPicture(M,t,w)}} />
              </label>
              ${f.filter(M=>M!==y.image).length?m`<div class="fp3d-picture-reuse" title=${this.t("picture_reuse")}>
                    ${f.filter(M=>M!==y.image&&this._images[M]).map(M=>m`<button class="fp3d-picture-reuse-btn" ?disabled=${!e} @click=${()=>h(w,{image:M})}><img src=${this._images[M].url} alt="" /></button>`)}
                  </div>`:b}
              <input
                type="url"
                placeholder=${this.t("picture_url")}
                .value=${/^https?:\/\//.test(y.image)?y.image:""}
                ?disabled=${!e}
                @change=${M=>{let I=M.target.value.trim();I&&h(w,{image:I})}}
              />
              ${_.length?m`<fp3d-entity-picker
                    class="fp3d-picture-camera"
                    .options=${_}
                    .fixed=${[{id:"none",label:this.t("picture_camera_none")}]}
                    .value=${v(y)??"none"}
                    .placeholder=${this.t("picture_camera")}
                    ?disabled=${!e}
                    @change=${M=>{M.stopPropagation(),M.detail.value!=="none"?h(w,{image:`camera:${M.detail.value}`}):v(y)&&h(w,{image:""})}}
                  ></fp3d-entity-picker>`:b}
              <span class="fp3d-sub">${x?this.t("picture_matches"):""}</span>
              <button class="fp3d-btn" ?disabled=${!e} title=${this.t("delete")} @click=${()=>i(n.filter((M,I)=>I!==w))}>✕</button>
            </div>`})}
          ${e?m`<button class="fp3d-btn" @click=${()=>i([...n,{entity:g.entity,attribute:g.attribute,state:l(g.entity,g.attribute),image:""}])}>
                ${this.t("picture_add_value")}
              </button>`:b}
        </div>`)}
      ${e?m`<button class="fp3d-btn" @click=${()=>i([...n,{entity:o[0]?.id??"",attribute:null,state:"on",image:""}])}>${this.t("picture_add_entity")}</button>`:b}
      <p class="fp3d-sub">${this.t("screen_pictures_hint")}</p>
    </div>`}async uploadPicture(t,e,n){let i=t.target,o=i.files?.[0];if(i.value="",!o)return;let s=await createImageBitmap(o),a=Math.min(1,512/Math.max(s.width,s.height)),l=document.createElement("canvas");l.width=Math.round(s.width*a),l.height=Math.round(s.height*a),l.getContext("2d").drawImage(s,0,0,l.width,l.height);let c=l.toDataURL(o.type==="image/png"?"image/png":"image/jpeg",.85),d=q("pic");await yi(this.hass,d,c),this._images={...this._images,[d]:{url:c,aspect:l.height/l.width}};let p=this.furnitureItem?.id===e.id?this.furnitureItem.pictures??[]:e.pictures??[];this.updateFurniture({pictures:p.map((u,h)=>h===n?{...u,image:d}:u)})}libIndex=null;libraryEntries(t){let e=kt("fridge_smart")||kt("household")?["fridge_smart"]:[],n=this.hass?Ah(this.editorHost()):[],i=`${t}|${cl()}|${this.packs?.length??0}|${e.length}|${n.map(a=>a.label+a.picture+(a.revision??""))}`;if(this.libIndex?.key===i)return this.libIndex.entries;let s=n.map(a=>{let l=`module:${a.kind}:${a.label}:${a.picture}:${a.revision??""}`;return{type:l,key:l,label:a.label,search:`${a.label} ${a.note??""} ${this.t(`lib_kind_${a.kind}`)}`,kind:a.kind,rooms:[],electric:!1,light:!1,outdoor:!1,size:Ct(a.picture),pack:null,packLabel:a.note??null,packRelease:0,family:null,variant:null,pic:a.picture,run:a.onTap}}).concat(mu({packs:this.packs??[],basics:uu(e),language:t,basicName:a=>this.t(`furn_${a}`),basicNameEn:a=>vt(Za,`furn_${a}`),kindName:a=>this.t(`lib_kind_${a}`),size:Ct}));return this.libIndex={key:i,entries:s},s}libraryThumb=async t=>{let e=await Ui(),[n,i,o]=t.size;return e.setPlanItems("editor",this._doc.settings.items),e.furniturePreview({type:t.pic??t.type,w:n,d:i,h:o,variant:null,lamp:li[t.type]??null},96,this.packs??[])};renderFurnitureLibrary(){let t=this.room,e=this.hass?.language??"en";return m`<section>
      <h3>${this.t("furniture_add")}</h3>
      <p class="fp3d-sub">${t?this.t("furniture_into",{room:t.name}):this.t("furniture_pick_room")}</p>
      <fp3d-library
        .entries=${this.libraryEntries(e)}
        .language=${e}
        .roomHint=${t?fu(t.name):null}
        .admin=${this.isAdmin}
        .t=${(n,i)=>this.t(n,i)}
        .thumb=${this.libraryThumb}
        @library-add=${n=>this.addFurniture(n.detail.type,!!n.detail.mirror)}
        @library-preview=${n=>{n.detail.type&&n.detail.element?this.showPreview(n.detail.type,n.detail.element):this._preview=null}}
      ></fp3d-library>
    </section>
    <div class="fp3d-ext-teaser">
      <b>${this.t("ext_teaser_title")}</b>
      <span class="fp3d-sub">${this.t("ext_teaser_text")}</span>
      <button class="fp3d-btn fp3d-primary" @click=${()=>this.dispatchEvent(new CustomEvent("open-extensions",{bubbles:!0,composed:!0}))}>${this.t("ext_open")}</button>
    </div>`}async showPreview(t,e){let n=e.getBoundingClientRect(),i={left:Math.max(8,n.left-196),top:Math.max(8,Math.min(window.innerHeight-200,n.top+n.height/2-95))};this._preview={type:t,url:null,...i};try{let o=await Ui(),[s,a,l]=Ct(t),c=o.furniturePreview({type:t,w:s,d:a,h:l,variant:null,lamp:li[t]??null},180,this.packs??[]);this._preview?.type===t&&(this._preview={type:t,url:c,...i})}catch{this._preview=null}}renderPreview(){let t=this._preview;return t?m`<div class="fp3d-preview" style="left:${t.left}px;top:${t.top}px" aria-hidden="true">
      ${t.url?m`<img src=${t.url} alt="" />`:m`<span class="fp3d-preview-wait"></span>`}
      <b>${Ce(this.hass,t.type)}</b>
    </div>`:b}renderDeviceForm(t){let e=this.isAdmin,n=ot(t.entity_id),i=n==="light",o=t.mount??"ceiling",s=n?_o(n,this.floor?.height??2.5,i?o:null):1;return m`<section>
      <div class="fp3d-h3row"><h3>${this.t("device")}</h3>${this.fixButton("device",t.entity_id)}</div>
      <p class="fp3d-dev-title">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d=${n?Ii(n):""} />
        </svg>
        ${ht(this.hass,t.entity_id)}
      </p>
      <div class="fp3d-form">
        ${i?m`<label class="fp3d-field fp3d-wide"
              >${this.t("lamp_mount")}
              <select ?disabled=${!e} @change=${a=>this.updateDevice({mount:a.target.value,y:null})}>
                ${["ceiling","floor","table","wall"].map(a=>m`<option value=${a} ?selected=${a===o}>${this.t(`lamp_${a}`)}</option>`)}
              </select></label
            >
            ${this.glowScaleField(t.glow_scale,a=>this.updateDevice({glow_scale:a}))}`:n==="camera"?m`<label class="fp3d-field fp3d-wide"
                >${this.t("camera_mount")}
                <select ?disabled=${!e} @change=${a=>this.updateDevice({mount:a.target.value,y:null})}>
                  <option value="wall" ?selected=${(t.mount??"wall")==="wall"}>${this.t("camera_mount_wall")}</option>
                  <option value="ceiling" ?selected=${t.mount==="ceiling"}>${this.t("camera_mount_ceiling")}</option>
                </select></label
              >`:b}
        ${this.len(this.t("x"),t.x,a=>this.updateDevice({x:a}))} ${this.len(this.t("z"),t.z,a=>this.updateDevice({z:a}))}
        ${this.len(this.t("marker_height"),t.y??s,a=>this.updateDevice({y:Math.max(0,a)}),.05,0)}
        ${this.num(this.t("rotation"),t.rotation??0,a=>this.updateDevice({rotation:(a%360+360)%360}),1)}
        ${n==="camera"?m`${this.num(this.t("camera_fov"),t.fov??(t.mount==="ceiling"?360:90),a=>this.updateDevice({fov:Math.min(360,Math.max(10,a))}),5,10)}
            ${this.len(this.t("camera_reach"),t.reach??(t.mount==="ceiling"?3:4.5),a=>this.updateDevice({reach:Math.min(50,Math.max(.5,a))}),.5,.5)}
            ${this.num(this.t("camera_tilt"),t.tilt??(t.mount==="ceiling"?65:20),a=>this.updateDevice({tilt:Math.min(90,Math.max(0,a))}),5,0)}
            <label class="fp3d-check fp3d-wide"
              ><input type="checkbox" .checked=${t.cone!==!1} ?disabled=${!e} @change=${a=>this.updateDevice({cone:a.target.checked?null:!1})} />
              ${this.t("camera_cone")}</label
            >
            <label class="fp3d-check fp3d-wide" title=${this.t("camera_detect_pins_hint")}
              ><input type="checkbox" .checked=${t.detect_pins!==!1} ?disabled=${!e} @change=${a=>this.updateDevice({detect_pins:a.target.checked?null:!1})} />
              ${this.t("camera_detect_pins")}</label
            >
            <label class="fp3d-check fp3d-wide" title=${this.t("camera_detect_popup_hint")}
              ><input type="checkbox" .checked=${!!t.detect_popup} ?disabled=${!e} @change=${a=>this.updateDevice({detect_popup:a.target.checked})} />
              ${this.t("camera_detect_popup")}</label
            >
            <p class="fp3d-sub fp3d-wide">${this.t("camera_aim_hint")}</p>
            ${this.renderCameraDetections(t.entity_id)}`:b}
        ${n&&rd.has(n)?m`<label class="fp3d-check fp3d-wide" title=${this.t("device_confirm_hint")}
              ><input type="checkbox" .checked=${!!t.confirm} ?disabled=${!e} @change=${a=>this.updateDevice({confirm:a.target.checked})} />
              ${this.t("device_confirm")}</label
            >`:b}
        ${kt("energy_pro")&&ch(this.hass,t.entity_id)?m`<label class="fp3d-check fp3d-wide" title=${this.t("furn_holo_hint")}
              ><input type="checkbox" .checked=${!!t.holo} ?disabled=${!e} @change=${a=>this.updateDevice({holo:a.target.checked||void 0})} />
              ${this.t("furn_holo")}</label
            >`:b}
        ${this.markerSelect(t.marker??null,a=>this.updateDevice({marker:a}))}
        <label class="fp3d-field fp3d-wide" title=${this.t("device_name_hint")}
          >${this.t("device_name")}
          <input type="text" .value=${t.name??""} ?disabled=${!e} maxlength="60" placeholder=${ht(this.hass,t.entity_id)} @change=${a=>this.updateDevice({name:a.target.value.trim()||null})}
        /></label>
        <label class="fp3d-field fp3d-wide" title=${this.t("aliases_hint")}
          >${this.t("aliases")}
          <input type="text" maxlength="240" .value=${(t.aliases??[]).join(", ")} ?disabled=${!e} placeholder=${this.t("aliases_placeholder")} @change=${a=>this.updateDevice({aliases:lo(a.target.value)})}
        /></label>
        ${t.name?m`<label class="fp3d-check fp3d-wide"
              ><input type="checkbox" .checked=${!!t.show_name} ?disabled=${!e} @change=${a=>this.updateDevice({show_name:a.target.checked||void 0})} />
              ${this.t("show_name")}</label
            >`:b}
        ${this.iconInput(t.icon,a=>this.updateDevice({icon:a}))}
      </div>
      ${e?m`<div class="fp3d-actions">
            <button class="fp3d-btn" @click=${()=>this.centreDevice()}>${this.t("device_centre")}</button>
            ${t.y!==null?m`<button class="fp3d-btn" @click=${()=>this.updateDevice({y:null})}>${this.t("height_auto")}</button>`:b}
            ${this.renderAsFurniture(t)}
            <button
              class="fp3d-btn fp3d-danger"
              @click=${()=>{this.removeDevice(t.entity_id),this._deviceId=null}}
            >
              ${this.t("devices_remove")}
            </button>
          </div>`:b}
    </section>`}renderDeviceList(t){let e=this.isAdmin,n=this.hass,i=t.area_id?n?.areas?.[t.area_id]?.name:void 0,o=n?ze(n,t.area_id).filter($=>Be(ot($))):[],s=new Set([...this.floor?.placements.filter($=>B([$.x,$.z],t.points)).map($=>$.entity_id)??[],...this.floor?.furniture.filter($=>Kt($.type)&&$.entity&&B([$.x,$.z],t.points)).map($=>$.entity)??[]]),a=n&&this.floor?gd(n,this.floor,{...t,hidden:[]}).shown:[],l=n?[...new Set([...o,...[...s].filter($=>Dn(n,$)&&Be(ot($))),...a.filter($=>Be(ot($)))])]:o,c=n?bo(n,l):[],d=c.map($=>$.primary).filter($=>!s.has($)&&(o.includes($)||!a.includes($))),p=this._deviceQuery.trim().toLowerCase(),u=$=>!p||ht(n,$,i).toLowerCase().includes(p)||$.includes(p),h=this.floor?.placements.filter($=>ot($.entity_id)==="light"&&($.mount??"ceiling")==="ceiling"&&B([$.x,$.z],t.points)).length,f=new Set(t.panel??[]),_=new Set(t.hidden??[]),v=new Set(t.no_state??[]),g=new Map;for(let $ of this._doc.floors)for(let A of[...$.placements.map(H=>[H.entity_id,H.x,H.z]),...$.furniture.filter(H=>Kt(H.type)&&H.entity).map(H=>[H.entity,H.x,H.z])]){let H=$.rooms.find(E=>B([A[1],A[2]],E.points));H&&H.id!==t.id&&g.set(A[0],H.name)}let w=($,A=!1,H=i,E=!1)=>{let D=s.has($),S=D?void 0:g.get($);return m`<div class="fp3d-row fp3d-dev-row ${A||E?"fp3d-dev-extra":""} ${_.has($)?"fp3d-dev-hidden":""}">
        <button class="fp3d-dev-name ${D?"":"fp3d-muted"}" ?disabled=${!D} @click=${()=>this.selectItem("device",$)}>
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d=${Ii(ot($))} />
          </svg>
          <span>${ht(n,$,H)}${S?m`<small class="fp3d-muted"> · ${this.t("devices_placed_in",{room:S})}</small>`:b}</span>
        </button>
        ${e&&!A?m`<button
              class="fp3d-pin ${_.has($)?"fp3d-pin-on":""}"
              aria-pressed=${_.has($)}
              title=${this.t(_.has($)?"panel_unhide":"panel_hide")}
              @click=${()=>this.updateRoom({hidden:_.has($)?[..._].filter(R=>R!==$):[..._,$]})}
            >
              ${_.has($)?"\u{1F648}":"\u{1F441}"}
            </button>`:b}
        ${e&&!A&&!_.has($)?m`<button
              class="fp3d-pin ${v.has($)?"fp3d-pin-on":""}"
              aria-pressed=${v.has($)}
              title=${this.t(v.has($)?"panel_state_show":"panel_state_hide")}
              @click=${()=>this.updateRoom({no_state:v.has($)?[...v].filter(R=>R!==$):[...v,$]})}
            >
              ${v.has($)?"\u2205":"Aa"}
            </button>`:b}
        ${e&&!D?m`<button
              class="fp3d-pin ${f.has($)?"fp3d-pin-on":""}"
              aria-pressed=${f.has($)}
              title=${this.t(f.has($)?"panel_unpin":"panel_pin")}
              @click=${()=>this.updateRoom({panel:f.has($)?[...f].filter(R=>R!==$):[...f,$]})}
            >
              ${f.has($)?"\u2605":"\u2606"}
            </button>`:b}
        ${e?D?m`<button class="fp3d-link" @click=${()=>this.removeDevice($)}>${this.t("devices_remove")}</button>`:m`<button class="fp3d-link" @click=${()=>this.placeDevices([$])}>${this.t("devices_place")}</button>`:b}
      </div>`},y=e?this._devSource:"area",x=$=>{this._devSource=$,this._deviceQuery=""},M=m`<input
      class="fp3d-search"
      type="search"
      placeholder=${this.t("devices_search")}
      .value=${this._deviceQuery}
      @input=${$=>this._deviceQuery=$.target.value}
    />`,I=()=>{confirm(this.t("devices_place_all_confirm",{n:d.length}))&&this.placeDevices(d)};return m`<section>
      <h3>${this.t("devices")}</h3>
      <p class="fp3d-sub">${this.t("devices_panel_hint")}</p>
      ${e?m`<div class="fp3d-seg fp3d-dev-source">
            <button aria-pressed=${y==="area"} @click=${()=>x("area")}>${this.t("devices_src_area")}${l.length?` (${c.length})`:""}</button>
            <button aria-pressed=${y==="other"} @click=${()=>x("other")}>${this.t("devices_src_other")}</button>
            <button aria-pressed=${y==="none"} @click=${()=>x("none")}>${this.t("devices_src_none")}</button>
          </div>`:b}
      ${y!=="area"?m`${M}${this.renderDeviceExtras(t,w,y)}`:t.area_id?l.length?m`${e&&(h??0)>=2?m`<button class="fp3d-btn fp3d-wide-btn" @click=${()=>this.spreadCeilingLights(t)}>${this.t("lights_spread")}</button>`:b}
              ${l.length>8?M:b}
              <div class="fp3d-room-list">
                ${c.map($=>{let A=$.others.filter(u),H=this._expanded.has($.primary)||!!p&&A.length>0;return!u($.primary)&&!A.length?b:m`${w($.primary)}
                  ${$.others.length?m`<button
                        class="fp3d-more"
                        @click=${()=>{let E=new Set(this._expanded);E.has($.primary)?E.delete($.primary):E.add($.primary),this._expanded=E}}
                      >
                        ${H?this.t("devices_less"):this.t("devices_more",{n:$.others.length})}
                      </button>`:b}
                  ${H?this.renderDeviceOthers(p?A:$.others,E=>w(E,!1,i,!0),_,e):b}`})}
              </div>
              ${e&&d.length>1?m`<button class="fp3d-link fp3d-place-all" @click=${I}>${this.t("devices_place_all_n",{n:d.length})}</button>`:b}
              <p class="fp3d-sub">${this.t("devices_hint")}</p>`:m`<p class="fp3d-sub">${this.t("devices_none")}</p>`:m`<p class="fp3d-sub">${this.t("devices_none_area")}</p>`}
    </section>`}renderDeviceOthers(t,e,n,i){let s=t.every(l=>n.has(l)),a=()=>{let l=new Set(n);for(let c of t)s?l.delete(c):l.add(c);this.updateRoom({hidden:[...l]})};return m`${i&&t.length>=5?m`<button class="fp3d-link fp3d-dev-all" @click=${a}>
            ${this.t(s?"devices_show_all":"devices_hide_all",{n:t.length})}
          </button>`:b}
      ${t.slice(0,40).map(e)}
      ${t.length>40?m`<p class="fp3d-sub">${this.t("devices_narrow",{n:t.length-40})}</p>`:b}`}renderDeviceExtras(t,e,n){let i=this.hass;if(!i)return b;let o=50,s=this._deviceQuery.trim().toLowerCase(),a=(d,p)=>!s||`${ht(i,d,p)} ${d} ${p??""}`.toLowerCase().includes(s),l=d=>d>0?m`<p class="fp3d-sub">${this.t("devices_narrow",{n:d})}</p>`:b;if(n==="other"){let d=0,p=0,u=ld(i,t.area_id).map(h=>{let f=h.ids.filter(v=>a(v,h.name)),_=f.slice(0,Math.max(0,o-d));return d+=_.length,p+=f.length-_.length,_.length?m`<div class="fp3d-dev-area">${h.name}</div>${_.map(v=>e(v,!1,h.name))}`:b});return d?m`<div class="fp3d-room-list">${u}</div>${l(p)}`:m`<p class="fp3d-sub">${this.t("devices_none")}</p>`}let c=dd(i).filter(d=>a(d));return c.length?m`<div class="fp3d-room-list">${c.slice(0,o).map(d=>e(d))}</div>${l(c.length-Math.min(c.length,o))}`:m`<p class="fp3d-sub">${this.t("devices_none")}</p>`}renderRoomClimate(t){let e=this.hass;if(!e)return b;let n=(s,a)=>{let l={...t.climate??{},[s]:a},c=Object.values(l).every(d=>d==null);this.updateRoom({climate:c?null:l})},i=!!t.climate&&Object.values(t.climate).some(s=>s!=null),o=(s,a)=>{let l=js[s],c=cd(e,this.floor??null,{...t,climate:null},s),d=Us[s],p=this.entityOptions(u=>Bt(u)&&e.states[u]?.attributes.device_class===l||!!d&&u.startsWith("climate.")&&typeof e.states[u]?.attributes[d]=="number").map(u=>({...u,rank:(ue(e,u.id)===t.area_id?0:1)+(Ks(e,u.id)?0:2)})).sort((u,h)=>u.rank-h.rank).map(({id:u,label:h})=>({id:u,label:h}));return this.entitySelect(a,t.climate?.[s]??null,c[0]??null,p,u=>n(s,u))};return m`<details class="fp3d-points" ?open=${i}>
      <summary>${this.t("climate")}</summary>
      <div class="fp3d-form">
        ${o("temperature",this.t("climate_temperature"))} ${o("humidity",this.t("climate_humidity"))} ${o("co2",this.t("climate_co2"))}
      </div>
      <p class="fp3d-sub">${this.t("climate_hint")}</p>
    </details>`}renderBackgroundForm(t){let e=t.background;return m`<details class="fp3d-section" ?open=${this._bgOpen} @toggle=${n=>this._bgOpen=n.target.open}>
      <summary>${this.t("background")}</summary>
      <div class="fp3d-form">
        <label class="fp3d-btn fp3d-wide fp3d-upload"
          >${this.t("background_upload")}<input type="file" accept="image/png,image/jpeg,image/webp" @change=${this.uploadBackground}
        /></label>
        ${e?m`${this.len(this.t("x"),e.x,n=>this.updateFloor({background:{...e,x:n}}))}
              ${this.len(this.t("z"),e.z,n=>this.updateFloor({background:{...e,z:n}}))}
              ${this.len(this.t("background_width"),e.width,n=>this.updateFloor({background:{...e,width:Math.max(.1,n)}}),.01,.1)}
              ${this.num(this.t("background_rotation"),e.rotation??0,n=>this.updateFloor({background:{...e,rotation:Math.round(n*10)/10}}),.5)}
              ${this.isAdmin?m`<button
                      class="fp3d-btn fp3d-wide ${this._bgEdit?"fp3d-primary":""}"
                      aria-pressed=${this._bgEdit}
                      @click=${()=>{this._bgEdit=!this._bgEdit,this._bgEdit&&(this._tool="select")}}
                    >
                      ${this.t(this._bgEdit?"background_edit_done":"background_edit")}
                    </button>
                    <p class="fp3d-sub fp3d-wide">${this.t(this._bgEdit?"background_handles_hint":"background_fixed_hint")}</p>
                  ${ss(this._doc)&&t.id===Ci(this._doc)?m`<button class="fp3d-btn fp3d-wide ${this._bgMap?"fp3d-primary":""}" aria-pressed=${!!this._bgMap} @click=${()=>{this._bgMap=this._bgMap?null:[],this._bgLevel=null,this._bgRuler=null,this._bgEdit=!1}}>🗺 ${this.t(this._bgMap?"bg_map_cancel":"bg_map")}</button>
                        <p class="fp3d-sub fp3d-wide">${this.t(this._bgMap?`bg_map_${this._bgMap.length+1}`:"bg_map_hint")}</p>`:b}
                  <button class="fp3d-btn fp3d-wide ${this._bgLevel?"fp3d-primary":""}" aria-pressed=${!!this._bgLevel} @click=${()=>{this._bgLevel=this._bgLevel?null:[],this._bgMap=null,this._bgRuler=null,this._bgEdit=!1}}>📐 ${this.t(this._bgLevel?"bg_level_cancel":"bg_level")}</button>
                  ${this._bgLevel?m`<p class="fp3d-sub fp3d-wide">${this.t(this._bgLevel.length?"bg_level_second":"bg_level_first")}</p>`:b}
                  <button class="fp3d-btn fp3d-wide ${this._bgRuler?"fp3d-primary":""}" aria-pressed=${!!this._bgRuler} @click=${()=>{this._bgRuler=this._bgRuler?null:[],this._bgLevel=null,this._bgMap=null,this._bgEdit=!1}}>📏 ${this.t(this._bgRuler?"bg_ruler_cancel":"bg_ruler")}</button>
                  ${this._bgRuler?this._bgRuler.length<2?m`<p class="fp3d-sub fp3d-wide">${this.t(this._bgRuler.length?"bg_ruler_second":"bg_ruler_first")}</p>`:m`<p class="fp3d-sub fp3d-wide">${this.t("bg_ruler_length_hint",{m:this.m(Math.hypot(this._bgRuler[1][0]-this._bgRuler[0][0],this._bgRuler[1][1]-this._bgRuler[0][1]))})}</p>
                          <label class="fp3d-field"
                            >${Mi(this.t("bg_ruler_length"),this.unit)}
                            <input type=${this.unit==="imperial"?"text":"number"} min="0.01" step="0.01" .value=${this._bgRulerLen?this.lenValue(this._bgRulerLen):""} @input=${n=>this._bgRulerLen=this.readLen(n.target.value)??0} @keydown=${n=>n.key==="Enter"&&this.applyBgRuler(this._bgRulerLen)}
                          /></label>
                          <button class="fp3d-btn fp3d-primary" ?disabled=${!(this._bgRulerLen>0)} @click=${()=>this.applyBgRuler(this._bgRulerLen)}>${this.t("bg_ruler_apply")}</button>`:b}`:b}
              <label class="fp3d-field"
                >${this.t("background_opacity")}
                <input
                  type="range"
                  min="0.05"
                  max="1"
                  step="0.05"
                  .value=${String(e.opacity)}
                  @change=${n=>this.updateFloor({background:{...e,opacity:parseFloat(n.target.value)}})}
              /></label>
              <button class="fp3d-btn fp3d-danger fp3d-wide" @click=${()=>this.updateFloor({background:null})}>${this.t("background_remove")}</button>`:b}
      </div>
    </details>`}async loadDiagnostics(){if(this.hass)try{this._diag=await ur(this.hass)}catch{this._diag="error"}}async changeDiagnostics(t){if(!(!this.hass||this._diagBusy)&&!(t==="delete"&&!confirm(this.t("diag_delete_confirm")))){this._diagBusy=!0,this._diagNote="";try{this._diag=t==="delete"?await hc(this.hass):await pc(this.hass,t==="on"),t==="delete"&&(this._diagNote=this.t("diag_deleted")),window.dispatchEvent(new CustomEvent("homeplan3d-diagnostics",{detail:{enabled:this._diag.enabled}}))}catch{this._diagNote=this.t(t==="delete"?"diag_delete_failed":"save_error")}this._diagBusy=!1}}renderDiagnostics(t=!1){let e=this._diag,n=e!==null&&e!=="error"&&e.enabled;return m`<details
      class="fp3d-section"
      ?open=${t}
      @toggle=${i=>{i.target.open&&this.loadDiagnostics()}}
    >
      <summary>${this.t("diag_title")}</summary>
      <p class="fp3d-sub">${this.t("diag_intro")}</p>
      <p class="fp3d-sub"><b>${this.t("diag_sent_head")}</b> ${this.t("diag_sent")}</p>
      <p class="fp3d-sub"><b>${this.t("diag_never_head")}</b> ${this.t("diag_never")}</p>
      <p class="fp3d-sub">
        ${this.t("diag_voluntary")}
      </p>
      ${e===null?m`<p class="fp3d-sub">${this.t("loading")}</p>`:e==="error"?m`<p class="fp3d-sub">${this.t("diag_unavailable")}</p>`:m`<label class="fp3d-check fp3d-wide"
                ><input type="checkbox" .checked=${n} ?disabled=${this._diagBusy} @change=${i=>{this.changeDiagnostics(i.target.checked?"on":"off")}} />
                ${this.t("diag_switch")}</label
              >
              <div class="fp3d-actions">
                <button class="fp3d-btn" @click=${()=>this._diagView=!0}>${this.t("diag_view")}</button>
                <button class="fp3d-btn" ?disabled=${this._diagBusy} @click=${()=>{this.changeDiagnostics("delete")}}>${this.t("diag_delete")}</button>
              </div>`}
      ${this._diagNote?m`<p class="fp3d-sub">${this._diagNote}</p>`:b}
    </details>`}renderDiagnosticsView(){let t=this._diag;if(!this._diagView||!t||t==="error")return b;let e=t.enabled;return m`<div class="fp3d-wv-veil" @click=${n=>ws(n)&&(this._diagView=!1)}>
      <div class="fp3d-wv fp3d-diag" role="dialog" aria-label=${this.t("diag_view")}>
        <h4 class="fp3d-lib-head">${this.t("diag_view_head")}</h4>
        <pre class="fp3d-diag-json">${JSON.stringify(t.preview,null,2)}</pre>
        <p class="fp3d-sub">${this.t(e?"diag_view_hint_on":"diag_view_hint_off")}</p>
        <div class="fp3d-actions"><button class="fp3d-btn fp3d-primary" @click=${()=>this._diagView=!1}>${this.t("close")}</button></div>
      </div>
    </div>`}async loadHistory(){if(this.hass)try{this._history=await ic(this.hass,this.planId)}catch{this._history=[]}}async restoreFromHistory(t){!this.hass||!confirm(this.t("backup_restore_confirm",{time:this.snapshotTime(t)}))||(await sc(this.hass,t.id,this.planId),this._notice=this.t("backup_restored"),await this.loadHistory())}async exportBackup(){if(this.hass){this._backupBusy=!0;try{let t=await dc(this.hass),e={},n=new Set([t.building,...(t.plans??[]).map(o=>o.building)].flatMap(o=>[...bc(o)]));for(let o of n)try{e[o]=await Ho(this.hass,o)}catch{}let i=new Date().toISOString().slice(0,10);gr(`homeplan3d-${this.t("export_name_full")}-${i}.json`,JSON.stringify({...t,exported_at:new Date().toISOString(),images:e}))}catch(t){alert(this.t("backup_import_error",{error:String(t?.message??t)}))}finally{this._backupBusy=!1}}}async importBackup(t){let e=t.target,n=e.files?.[0];if(e.value="",!n||!this.hass)return;let i;try{i=JSON.parse(await n.text())}catch{alert(this.t("import_error_not_json"));return}if(i?.format!=="homeplan3d-backup"||!i.building){alert(this.t("backup_full_not_backup"));return}if(confirm(this.t("backup_full_confirm"))){this._backupBusy=!0;try{let o=await cc(this.hass,i),s=0;for(let[l,c]of Object.entries(i.images??{}))try{await yi(this.hass,l,c),s++}catch{}this.setDoc(un(o.building)),this._floorId=o.building.floors[0]?.id??null,this.selectItem("room",null),this.fit(),this.dispatchEvent(new CustomEvent("packs-changed",{bubbles:!0,composed:!0}));let a=o.skipped.length?` ${this.t("backup_full_skipped",{packs:o.skipped.map(l=>l.id).join(", ")})}`:"";this._notice=this.t("backup_full_restored",{packs:o.packs,pictures:s})+a}catch(o){let s=o??{},a=String(s.message??s.error?.message??s.code??s.error?.code??o);alert(/connection lost|not_connected|^3$/i.test(a)?this.t("backup_connection_error"):this.t("backup_import_error",{error:a}))}finally{this._backupBusy=!1}}}exportPlan(t){let e=new Date().toISOString().slice(0,10);gr(`homeplan3d-${this.t(t?"export_name_template":"export_name_backup")}-${e}.json`,JSON.stringify(_c(this._doc,t),null,2))}async importPlan(t){let e=t.target,n=e.files?.[0];if(e.value="",!n||!this.hass)return;let i;try{i=Lo(await n.text())}catch(o){let s=o.message;alert(s==="not_json"?this.t("import_error_not_json"):s==="not_plan"?this.t("import_error_not_plan"):this.t("backup_import_error",{error:s}));return}confirm(this.t("backup_import_confirm"))&&(await oc(this.hass,this.planId).catch(()=>{}),this.setDoc(i),this._floorId=i.floors[0]?.id??null,this.selectItem("room",null),this.fit(),this._notice=this.t("backup_imported"))}snapshotTime(t){return new Date(t.saved_at*1e3).toLocaleString(this.hass?.language,{dateStyle:"short",timeStyle:"short"})}renderBackup(){return m`<details
      class="fp3d-section"
      @toggle=${t=>{t.target.open&&this.loadHistory()}}
    >
      <summary>${this.t("backup")}</summary>
      <h4 class="fp3d-lib-head">${this.t("backup_history")}</h4>
      ${this._history===null?m`<p class="fp3d-sub">${this.t("loading")}</p>`:this._history.length?m`<div class="fp3d-room-list">
              ${this._history.map(t=>m`<div class="fp3d-row fp3d-dev-row">
                  <span>${this.snapshotTime(t)} <span class="fp3d-muted">· ${this.t("backup_summary",{rooms:t.rooms,furniture:t.furniture})}</span></span>
                  <button class="fp3d-link" @click=${()=>this.restoreFromHistory(t)}>${this.t("backup_restore")}</button>
                </div>`)}
            </div>`:m`<p class="fp3d-sub">${this.t("backup_none")}</p>`}
      <h4 class="fp3d-lib-head">${this.t("backup_file")}</h4>
      <div class="fp3d-actions">
        <button class="fp3d-btn" @click=${()=>this.exportPlan(!1)}>${this.t("backup_export")}</button>
        <button class="fp3d-btn" title=${this.t("backup_export_share_hint")} @click=${()=>this.exportPlan(!0)}>${this.t("backup_export_share")}</button>
        <label class="fp3d-btn fp3d-upload"
          >${this.t("backup_import")}<input type="file" accept="application/json,.json" @change=${this.importPlan}
        /></label>
      </div>
      <p class="fp3d-sub">${this.t("backup_hint")}</p>
      <h4 class="fp3d-lib-head">${this.t("backup_full")}</h4>
      <div class="fp3d-actions">
        <button class="fp3d-btn" ?disabled=${this._backupBusy} @click=${()=>this.exportBackup()}>${this._backupBusy?"\u2026":this.t("backup_full_export")}</button>
        <label class="fp3d-btn fp3d-upload"
          >${this.t("backup_full_import")}<input type="file" accept="application/json,.json" @change=${this.importBackup}
        /></label>
      </div>
      <p class="fp3d-sub">${this.t("backup_full_hint")}</p>
    </details>`}renderStyleSettings(){let t=this._doc.settings;dr(t.styles_custom);let e=this.isAdmin,n=_i(this._styleSel)?this._styleSel:_i(this._style3d)?this._style3d:"cozy",i=_i(n),o=c=>c.name??this.t(`style_${c.id}`),s=["neon","homely","designed","custom"],a=gi(),l=()=>{let{group:c,aliases:d,name:p,...u}=i,h=Cd(),f={...u,id:h,name:`${o(i)} ${this.t("style_own_suffix")}`,palette:i.natural?null:i.palette??ys[i.base],bg:i.bg??el[i.base]};this.change(_=>_.settings.styles_custom=[..._.settings.styles_custom??[],f]),this._styleSel=h};return m`<div class="fp3d-style-studio">
        <div class="fp3d-style-preview">
          ${this.previewView(this._doc,this._floorId,n)}
        </div>
        ${s.filter(c=>a.some(d=>d.group===c)).map(c=>m`<div class="fp3d-style-group">
              <span class="fp3d-sub">${this.t(`style_group_${c}`)}</span>
              <div class="fp3d-style-tiles">
                ${a.filter(d=>d.group===c).map(d=>m`<button class="fp3d-style-tile" aria-pressed=${d.id===n} @click=${()=>this._styleSel=d.id}>
                      <span class="fp3d-style-dot" style="background:linear-gradient(135deg, ${d.bg?.[0]??el[d.base][0]}, ${d.palette?.light??(d.natural?"#e9e2d6":ys[d.base].light)} 60%, ${d.palette?.line??(d.natural?"#b3885f":ys[d.base].line)})"></span>
                      ${o(d)}
                    </button>`)}
              </div>
            </div>`)}
        <div class="fp3d-actions">
          ${e?m`<button class="fp3d-btn fp3d-primary" @click=${l}>＋ ${this.t("style_new")}</button>`:b}
          <button class="fp3d-btn" @click=${()=>this.setStyle3d(n)}>${this.t("style_show_beside")}</button>
        </div>
        ${i.group==="custom"?this.renderOwnStyle(i):m`<p class="fp3d-sub">${this.t("style_builtin_hint")}</p>`}
        <details class="fp3d-section">
          <summary>🕒 ${this.t("style_times")}</summary>
          ${this.renderStylePlan()}
        </details>
        <div class="fp3d-form">
          <label class="fp3d-field"
            >${this.t("facade_color")}
            <input type="color" ?disabled=${!e} .value=${t.facade_color??"#e9e5de"} @change=${c=>this.setSettings({facade_color:c.target.value})} />
          </label>
          ${t.facade_color?m`<button class="fp3d-btn" ?disabled=${!e} @click=${()=>this.setSettings({facade_color:null})}>${this.t("color_reset")}</button>`:b}
        </div>
      </div>`}renderOwnStyle(t){let e=this.isAdmin,n=d=>this.change(p=>{let h=(p.settings.styles_custom??[]).find(f=>f.id===t.id);h&&Object.assign(h,d)}),i=t.palette??ys[t.base],o=d=>n({palette:{...i,...d}}),s=t.bg??el[t.base],a=(d,p,u)=>m`<label class="fp3d-field"
        >${this.t(d)}<input type="color" ?disabled=${!e} .value=${p} @input=${h=>u(h.target.value)}
      /></label>`,l=(d,p,u,h,f,_)=>m`<label class="fp3d-field"
        >${this.t(d)}<input type="range" min=${u} max=${h} step=${f} ?disabled=${!e} .value=${String(p)} @input=${v=>_(Number(v.target.value))}
      /></label>`,c=(d,p,u)=>m`<label class="fp3d-check fp3d-wide"><input type="checkbox" ?disabled=${!e} .checked=${p} @change=${h=>u(h.target.checked)} /> ${this.t(d)}</label>`;return m`<div class="fp3d-form fp3d-own-style">
      <label class="fp3d-field fp3d-wide"
        >${this.t("style_name")}<input type="text" ?disabled=${!e} .value=${t.name??""} @change=${d=>n({name:d.target.value.trim()||t.name})}
      /></label>
      ${c("style_natural",!!t.natural,d=>n({natural:d,palette:d?null:i,floors:d?t.floors??1:t.floors,cutDark:d?t.cutDark??!0:t.cutDark}))}
      ${c("style_dark",t.base==="neon",d=>n({base:d?"neon":"day"}))}
      ${t.natural?m`${l("style_dim",t.dim??0,0,.9,.01,d=>n({dim:d}))} ${l("style_floors",t.floors??0,0,1,.01,d=>n({floors:d}))}
          ${c("style_cut",!!t.cutDark,d=>n({cutDark:d}))}`:m`${a("style_line",i.line,d=>o({line:d}))} ${a("style_surface_dark",i.dark,d=>o({dark:d}))}
          ${a("style_surface_light",i.light,d=>o({light:d}))} ${l("style_hue",i.hue,0,1,.01,d=>o({hue:d}))}
          ${l("style_lift",i.lift,0,.7,.01,d=>o({lift:d}))} ${l("style_contrast",i.contrast,.5,7,.1,d=>o({contrast:d}))}
          ${c("style_signal",t.signal!==!1,d=>n({signal:d}))}`}
      ${l("style_sun",t.sun??0,0,.7,.01,d=>n({sun:d}))} ${l("style_ao",t.ao??0,0,.7,.01,d=>n({ao:d}))}
      ${c("style_shadows",!!t.shadows,d=>n({shadows:d}))}
      ${a("style_bg_top",s[0],d=>n({bg:[d,s[1]]}))} ${a("style_bg_bottom",s[1],d=>n({bg:[s[0],d]}))}
      ${e?m`<div class="fp3d-actions fp3d-wide">
            <button
              class="fp3d-btn fp3d-danger"
              @click=${()=>{this.change(d=>d.settings.styles_custom=(d.settings.styles_custom??[]).filter(p=>p.id!==t.id)),this._styleSel=null}}
            >
              ${this.t("style_delete")}
            </button>
          </div>`:b}
    </div>`}renderSlatInvert(t,e){if(!t.slat_invert&&(!e||ud(this.hass?.states[e])===null))return b;let n=i=>this.updateOpening(i?{slat_invert:!0,...e&&!t.cover?{cover:e}:{}}:{slat_invert:null});return m`<label class="fp3d-check fp3d-wide" title=${this.t("slat_invert_hint")}
      ><input type="checkbox" ?disabled=${!this.isAdmin} .checked=${!!t.slat_invert} @change=${i=>n(i.target.checked)} />
      ${this.t("slat_invert")}</label
    >`}renderStylePlan(){let t=this._doc.settings,e=(o,s)=>m`<label class="fp3d-field"
        >${this.t(s)}
        <select ?disabled=${!this.isAdmin} @change=${a=>this.setSettings({[o]:a.target.value||null})}>
          ${Ro(a=>this.t(a),t[o]??"",{none:!0})}
        </select>
      </label>`,n=(o,s,a)=>m`<label class="fp3d-field"
        >${this.t(s)}
        <input type="time" ?disabled=${!this.isAdmin} .value=${t[o]??a} @change=${l=>this.setSettings({[o]:l.target.value||null})} />
      </label>`,i=t.style_switch==="time";return m`<p class="fp3d-sub">${this.t("styles_hint")}</p>
      <div class="fp3d-form">
        ${e("style_day","style_day_label")} ${e("style_evening","style_evening_label")} ${e("style_night","style_night_label")}
        <label class="fp3d-field"
          >${this.t("style_switch")}
          <select ?disabled=${!this.isAdmin} @change=${o=>this.setSettings({style_switch:o.target.value==="time"?"time":null})}>
            <option value="sun" ?selected=${!i}>${this.t("style_switch_sun")}</option>
            <option value="time" ?selected=${i}>${this.t("style_switch_time")}</option>
          </select>
        </label>
        ${i?m`${n("style_morning_at","style_morning_at","07:00")} ${n("style_evening_at","style_evening_at","18:00")}`:b}
        ${n("style_night_at","style_night_at","23:00")}
        <p class="fp3d-sub fp3d-wide">${this.t("style_switch_hint")}</p>
        <label class="fp3d-field fp3d-wide"
          >${this.t("style_entity")}
          <input type="text" placeholder="input_select.neonplan_stil" ?disabled=${!this.isAdmin} .value=${t.style_entity??""} @change=${o=>this.setSettings({style_entity:o.target.value.trim()||null})} />
        </label>
        <p class="fp3d-sub fp3d-wide">${this.t("style_entity_hint")}</p>
      </div>`}renderBackdrop(){let t=this._doc.settings.backdrop??{},e=o=>this.change(s=>s.settings.backdrop={...s.settings.backdrop??{},...o}),n=t.kind??"",i=(o,s,a,l)=>m`<label class="fp3d-field"
        >${this.t(o)}
        <input type="color" .value=${s??a} @change=${c=>e({[l]:c.target.value})} />
      </label>`;return m`<details class="fp3d-section">
      <summary>🖼 ${this.t("backdrop")}</summary>
      <div class="fp3d-form">
        <label class="fp3d-field fp3d-wide"
          >${this.t("backdrop_kind")}
          <select @change=${o=>e({kind:o.target.value||null})}>
            ${["","color","gradient","image"].map(o=>m`<option value=${o} ?selected=${n===o}>${this.t(`backdrop_${o||"look"}`)}</option>`)}
          </select></label
        >
        ${n==="color"||n==="gradient"?i(n==="gradient"?"backdrop_top":"backdrop_color",t.color,"#0b1426","color"):b}
        ${n==="gradient"?i("backdrop_bottom",t.color2,"#03060c","color2"):b}
        ${n==="image"?m`<label class="fp3d-field fp3d-wide"
                >${this.t("backdrop_image_url")}
                <input type="text" placeholder="/local/hintergrund.jpg" .value=${t.image??""} @change=${o=>e({image:o.target.value.trim()||null})}
              /></label>
              <label class="fp3d-field fp3d-wide"
                >${this.t("backdrop_dim")} (${Math.round((t.dim??.45)*100)} %)
                <input type="range" min="0" max="90" .value=${String(Math.round((t.dim??.45)*100))} @change=${o=>e({dim:Number(o.target.value)/100})}
              /></label>
              ${t.image&&!gp(t.image)?m`<p class="fp3d-sub fp3d-wide fp3d-pack-error">${this.t("backdrop_image_bad")}</p>`:b}`:b}
      </div>
      <p class="fp3d-sub">${this.t("backdrop_hint")}</p>
    </details>`}renderTerrain(){let t=this._doc.settings.terrain??{},e=i=>{let o=structuredClone(this._doc);o.settings.terrain={...o.settings.terrain??{},...i},this.setDoc(o)},n=this._doc.floors.some(i=>i.elevation<-.3);return m`<details class="fp3d-section">
      <summary>⛰ ${this.t("terrain")}</summary>
      <p class="fp3d-sub">${this.t("terrain_hint")}</p>
      <div class="fp3d-form">
        ${this.len(this.t("terrain_level"),t.level??-.2,i=>e({level:Math.max(-20,Math.min(20,i))}),.05)}
        <label class="fp3d-check fp3d-wide" title=${this.t("terrain_earth_hint")}
          ><input type="checkbox" .checked=${t.earth!==!1} @change=${i=>e({earth:i.target.checked})} />
          ${this.t("terrain_earth")}</label
        >
      </div>
      <p class="fp3d-sub">${this.t(n?"terrain_cellar_hint":"terrain_no_cellar_hint")}</p>
      ${t.level!=null?m`<div class="fp3d-actions"><button class="fp3d-btn" @click=${()=>e({level:null})}>${this.t("terrain_reset")}</button></div>`:b}
    </details>`}renderSurroundings(){let t=this._doc.settings.surroundings??null,e=this.hass?.config?.latitude,n=this.hass?.config?.longitude,i=typeof e=="number"&&typeof n=="number"&&!(e===0&&n===0),o=this._surrRadius??t?.radius??150,s=this._doc.settings.north??0,a=ha(this._doc)??[0,0],l=async()=>{if(!(!i||this._surrBusy)){this._surrBusy=!0,this._surrError=null;try{let v=await _a(),g=await v.fetchSurroundings(e,n,o),w=ua(g),y=v.placeUnderPlan(g,w,this._doc);this.change(x=>{x.settings.surroundings={on:!0,at:Math.round(Date.now()/1e3),own:w,x:y.x,z:y.z,...g},x.settings.north=y.north}),this.floor?.rooms.length||this.fit()}catch(v){let g=v?.kind;this._surrError=g==="busy"||g==="empty"?`surround_err_${g}`:"surround_err_offline"}finally{this._surrBusy=!1}}},c=v=>this.change(g=>{g.settings.surroundings&&v(g.settings.surroundings,g)}),d=(v,g)=>{let w=wh(v,g);w!==void 0&&(v.own=w)},p=v=>c((g,w)=>{let y=yh(g,w.settings.north??0,v,a);g.x=y.x,g.z=y.z,w.settings.north=y.north,d(g,w)}),u=(v,g)=>c((w,y)=>{w.x=Math.round((w.x+v)*100)/100,w.z=Math.round((w.z+g)*100)/100,d(w,y)}),h=async()=>{let v=await _a();c((g,w)=>{let y=g.own===void 0?ua(g):g.own,x=v.placeUnderPlan(g,y,w);g.own=y,g.x=x.x,g.z=x.z,w.settings.north=x.north})},f=t?new Date(t.at*1e3).toLocaleDateString(this.hass?.language):"",_=t?ti(t,this._doc).size:0;return m`<details class="fp3d-section" open>
      <summary>🗺 ${this.t("surround")}</summary>
      <p class="fp3d-sub">${this.t("surround_hint")}</p>
      <p class="fp3d-sub">${this.t("surround_privacy")}</p>
      ${i?b:m`<p class="fp3d-warn">${this.t("surround_no_location")}</p>`}
      <div class="fp3d-form">
        <label class="fp3d-field"
          >${this.t("surround_radius")}
          <select ?disabled=${!this.isAdmin||this._surrBusy} @change=${v=>this._surrRadius=Number(v.target.value)}>
            ${gh.map(v=>m`<option value=${v} ?selected=${v===o}>${this.m(v,0)}</option>`)}
          </select></label
        >
        ${t?m`<label class="fp3d-check fp3d-wide"
              ><input type="checkbox" .checked=${t.on} ?disabled=${!this.isAdmin} @change=${v=>c(g=>g.on=v.target.checked)} />
              ${this.t("surround_show")}</label
            >
            <label class="fp3d-check fp3d-wide"
              ><input type="checkbox" .checked=${t.flat===!0} ?disabled=${!this.isAdmin} @change=${v=>c(g=>g.flat=v.target.checked)} />
              ${this.t("surround_flat")}</label
            >
            <label class="fp3d-check fp3d-wide"
              ><input type="checkbox" .checked=${t.roofs===!0} ?disabled=${!this.isAdmin||t.flat===!0} @change=${v=>c(g=>g.roofs=v.target.checked||void 0)} />
              ${this.t("surround_roofs")}</label
            >
            ${this.len(this.t("surround_y"),t.y??0,v=>c(g=>g.y=Math.round(Math.max(-30,Math.min(30,v))*100)/100||void 0),.05,-30)}
            <p class="fp3d-sub fp3d-wide">${this.t("surround_y_hint")}</p>`:b}
      </div>
      <div class="fp3d-actions">
        <button class="fp3d-btn fp3d-primary" ?disabled=${!this.isAdmin||!i||this._surrBusy} @click=${l}>
          ${this._surrBusy?this.t("surround_loading"):t?`\u{1F5FA} ${this.t("surround_reload")}`:`\u{1F5FA} ${this.t("surround_load")}`}
        </button>
        ${t?m`<button class="fp3d-btn" ?disabled=${!this.isAdmin} @click=${()=>this.change(v=>v.settings.surroundings=null)}>${this.t("surround_remove")}</button>`:b}
      </div>
      ${this._surrError?m`<p class="fp3d-warn">${this.t(this._surrError)}</p>`:b}
      ${t?m`<p class="fp3d-sub">
              ${this.t("surround_stats",{buildings:t.buildings.length-_,ways:t.ways.length,trees:t.trees.length,date:f})}
            </p>
            <h4>${this.t("surround_align")}</h4>
            <p class="fp3d-sub">${this.t(typeof t.own=="number"?"surround_align_hint":"surround_no_own")}</p>
            <div class="fp3d-actions fp3d-surr-pad">
              <button class="fp3d-btn" title=${this.t("surround_turn_left")} ?disabled=${!this.isAdmin} @click=${()=>p(-90)}>↺ 90°</button>
              <button class="fp3d-btn" ?disabled=${!this.isAdmin} @click=${()=>p(-1)}>↺ 1°</button>
              <button class="fp3d-btn" ?disabled=${!this.isAdmin} @click=${()=>p(1)}>↻ 1°</button>
              <button class="fp3d-btn" title=${this.t("surround_turn_right")} ?disabled=${!this.isAdmin} @click=${()=>p(90)}>↻ 90°</button>
            </div>
            <div class="fp3d-actions fp3d-surr-pad">
              <button class="fp3d-btn" ?disabled=${!this.isAdmin} @click=${()=>u(-.5,0)}>←</button>
              <button class="fp3d-btn" ?disabled=${!this.isAdmin} @click=${()=>u(0,-.5)}>↑</button>
              <button class="fp3d-btn" ?disabled=${!this.isAdmin} @click=${()=>u(0,.5)}>↓</button>
              <button class="fp3d-btn" ?disabled=${!this.isAdmin} @click=${()=>u(.5,0)}>→</button>
              <button class="fp3d-btn" ?disabled=${!this.isAdmin} @click=${h}>${this.t("surround_realign")}</button>
            </div>
            <p class="fp3d-sub">${this.t("surround_north",{deg:Math.round(s)})}</p>
            <h4>${this.t("surround_pick")}</h4>
            <p class="fp3d-sub">${this.t("surround_pick_hint")}</p>
            ${this.renderSurroundPick(t)}`:b}
      <p class="fp3d-sub fp3d-osm-credit"><a href=${_h} target="_blank" rel="noopener">${this.t("surround_credit")}</a></p>
    </details>`}renderSurroundPick(t){let e=ha(this._doc);if(!e)return b;let n=this._doc.settings.north??0,i=70,[o,s]=[e[0]-i/2,e[1]-i/2],a=u=>{let h=u.map(f=>nn(t,n,f));return!(h.every(f=>f[0]<o)||h.every(f=>f[0]>o+i)||h.every(f=>f[1]<s)||h.every(f=>f[1]>s+i))},l=ti(t,this._doc),c=u=>u.map(h=>nn(t,n,h).join(",")).join(" "),d=[...this._doc.floors].sort((u,h)=>Math.abs(u.elevation)-Math.abs(h.elevation))[0],p=u=>this.change(h=>{let f=h.settings.surroundings;if(!f)return;let _=!ti(f,h).has(u),v=ti({...f,hide:[],show:[]},h).has(u);f.hide=(f.hide??[]).filter(g=>g!==u),f.show=(f.show??[]).filter(g=>g!==u),_!==v&&(_?f.hide:f.show).push(u),f.hide.length||delete f.hide,f.show.length||delete f.show});return m`<svg class="fp3d-osm-pick" viewBox="${o} ${s} ${i} ${i}" role="img" aria-label=${this.t("surround_pick")}>
      ${t.ways.filter(u=>a(u.p)).map(u=>z`<polyline class=${`fp3d-osm-w fp3d-osm-${u.k}`} points=${c(u.p)} stroke-width=${Math.max(.6,u.w)} />`)}
      ${(d?.rooms??[]).filter(u=>!u.outdoor).map(u=>z`<polygon class="fp3d-osm-room" points=${u.points.map(h=>h.join(",")).join(" ")} />`)}
      ${t.buildings.map((u,h)=>a(u.p)?z`<polygon class=${l.has(h)?"fp3d-osm-own":"fp3d-osm-b"} points=${c(u.p)} @click=${()=>this.isAdmin&&p(h)}><title>${this.t(l.has(h)?"surround_pick_show":"surround_pick_hide")}</title></polygon>`:b)}
    </svg>`}renderSurroundPlan(t){let e=this._doc.settings.surroundings;if(!e?.on||!fa(this._doc,t))return b;let n=this._doc.settings.north??0,i=ti(e,this._doc),o=a=>a.map(l=>this.toScreen(nn(e,n,l)).join(",")).join(" "),s=this._view.scale;return z`<g class="fp3d-osm">
      ${e.areas.map(a=>z`<polygon class=${`fp3d-osm-a fp3d-osm-${a.k}`} points=${o(a.p)} />`)}
      ${e.ways.map(a=>z`<polyline class=${`fp3d-osm-w fp3d-osm-${a.k}`} points=${o(a.p)} stroke-width=${Math.max(1,a.w*s)} />`)}
      ${e.buildings.map((a,l)=>z`<polygon class=${i.has(l)?"fp3d-osm-own":"fp3d-osm-b"} points=${o(a.p)} />`)}
    </g>`}setSettings(t){let e=structuredClone(this._doc);Object.assign(e.settings,t),this.setDoc(e)}renderHouseSettings(){let t=this._doc.settings,e=n=>this.setSettings(n);return m`<details class="fp3d-section">
      <summary>${this.t("settings_house")}</summary>
      <div class="fp3d-form">
        ${this.len(this.t("wall_exterior"),t.wall_exterior,n=>e({wall_exterior:Math.min(1,Math.max(.02,n))}),.01,.02)}
        ${this.len(this.t("wall_interior"),t.wall_interior,n=>e({wall_interior:Math.min(1,Math.max(.02,n))}),.01,.02)}
        ${this.len(this.t("grid"),t.grid,n=>e({grid:Math.min(1,Math.max(.01,n))}),.01,.01)}
        <label class="fp3d-field" title=${this.t("units_hint")}
          >${this.t("units")}
          <select @change=${n=>{let i=n.target.value;e({units:i==="metric"||i==="imperial"?i:null})}}>
            <option value="auto" ?selected=${!t.units}>${this.t("units_auto",{unit:this.t(yr(this.hass,null)==="imperial"?"units_imperial":"units_metric")})}</option>
            <option value="metric" ?selected=${t.units==="metric"}>${this.t("units_metric")}</option>
            <option value="imperial" ?selected=${t.units==="imperial"}>${this.t("units_imperial")}</option>
          </select></label
        >
        ${this.num(this.t("north"),t.north,n=>e({north:(Math.round(n)%360+360)%360}),1)}
        <label class="fp3d-field fp3d-wide" title=${this.t("editor_floor_hint")}
          >${this.t("editor_floor")}
          <select @change=${n=>e({editor_floor:n.target.value||null})}>
            <option value="" ?selected=${!t.editor_floor}>${this.t("editor_floor_auto")}</option>
            ${this._doc.floors.map(n=>m`<option value=${n.id} ?selected=${t.editor_floor===n.id}>${n.name}</option>`)}
          </select></label
        >
        ${this.entitySelect(this.t("hh_notes"),t.household?.notes??null,void 0,this.entityOptions(n=>/^(input_text|text|sensor)\./.test(n)),n=>this.setHousehold({notes:n==="none"?null:n}))}
        <p class="fp3d-sub fp3d-wide">${this.t("hh_notes_hint")}</p>
        ${this.renderHouseholdCalendars()}
        <label class="fp3d-field fp3d-wide" title=${this.t("label_scale_hint")}
          >${this.t("label_scale")} · ${Math.round((t.label_scale??1)*100)} %
          <input type="range" min="50" max="200" step="10" .value=${String(Math.round((t.label_scale??1)*100))} ?disabled=${!this.isAdmin}
            @change=${n=>{let i=Number(n.target.value)/100;e({label_scale:Math.abs(i-1)<.01?null:Math.min(2,Math.max(.5,i))})}}
        /></label>
      </div>
      <p class="fp3d-sub">${this.t("north_hint")}</p>
    </details>`}renderHouseholdCalendars(){let t=Object.keys(this.hass?.states??{}).filter(i=>i.startsWith("calendar.")).sort();if(!t.length)return b;let e=this._doc.settings.household?.calendars??[],n=(i,o)=>{let s=o?[...new Set([...e,i])]:e.filter(a=>a!==i);this.setHousehold({calendars:s.length?s.slice(0,10):null})};return m`<fieldset class="fp3d-field fp3d-wide fp3d-hh-cals">
        <legend>${this.t("hh_calendars")}</legend>
        ${t.map(i=>m`<label class="fp3d-check"
              ><input type="checkbox" .checked=${e.includes(i)} ?disabled=${!this.isAdmin} @change=${o=>n(i,o.target.checked)} />
              ${ht(this.hass,i)}</label
            >`)}
      </fieldset>
      <p class="fp3d-sub fp3d-wide">${this.t("hh_calendars_hint")}</p>`}renderRoofBasics(){let t=this._doc.settings,e=n=>this.setSettings(n);return m`<section>
      <h3>${this.t("roof_basics")}</h3>
      <div class="fp3d-form">
        <label class="fp3d-field fp3d-wide"
          >${this.t("roof")}
          <select
            @change=${n=>{let i=n.target.value;i==="custom"?(this.useRoofSections(),this._tool="roof"):e({roof:{...t.roof,type:i}})}}
          >
            ${["none","flat","gable","custom"].map(n=>m`<option value=${n} ?selected=${n===t.roof.type}>${this.t(`roof_${n}`)}</option>`)}
          </select></label
        >
        ${t.roof.type==="gable"?m`<label class="fp3d-field fp3d-wide"
              >${this.t("roof_ridge")}
              <select @change=${n=>e({roof:{...t.roof,ridge:n.target.value==="short"?"short":null}})}>
                <option value="long" ?selected=${t.roof.ridge!=="short"}>${this.t("roof_ridge_long")}</option>
                <option value="short" ?selected=${t.roof.ridge==="short"}>${this.t("roof_ridge_short")}</option>
              </select></label
            >`:b}
        ${t.roof.type==="gable"?this.num(this.t("roof_pitch"),t.roof.pitch,n=>e({roof:{...t.roof,pitch:Math.min(60,Math.max(5,n))}}),1,5):b}
        ${t.roof.type!=="none"?this.len(this.t("roof_overhang"),t.roof.overhang,n=>e({roof:{...t.roof,overhang:Math.min(2,Math.max(0,n))}}),.05,0):b}
      </div>
    </section>`}renderWeatherSettings(){let t=this._doc.settings,e=n=>this.setSettings(n);return m`<details class="fp3d-section">
      <summary>${this.t("settings_weather")}</summary>
      <div class="fp3d-form">
        ${this.hass?this.entitySelect(this.t("weather_entity"),t.weather_entity??null,Gc(this.hass,null),this.entityOptions(n=>n.startsWith("weather.")),n=>e({weather_entity:n})):b}
        <div class="fp3d-sub fp3d-wide">${this.t("weather_effects")}</div>
        ${El.map(n=>{let i=t.weather_effects??Ps;return m`<label class="fp3d-check"
            ><input
              type="checkbox"
              .checked=${i.includes(n)}
              @change=${o=>{let s=o.target.checked;e({weather_effects:s?[...new Set([...i,n])]:i.filter(a=>a!==n)})}}
            />
            ${this.t(`weather_effect_${n}`)}</label
          >`})}
        <label class="fp3d-check fp3d-wide"
          ><input type="checkbox" .checked=${t.rain_warning!==!1} @change=${n=>e({rain_warning:n.target.checked})} />
          ${this.t("rain_warning")}</label
        >
        ${this.hass?m`${this.entitySelect(this.t("rain_entity"),t.rain_entity??null,void 0,this.entityOptions(n=>qc(this.hass,n)),n=>e({rain_entity:n==="none"?null:n}))}
              <p class="fp3d-sub fp3d-wide">${this.t("rain_entity_hint")}</p>`:b}
        <label class="fp3d-check fp3d-wide" title=${this.t("alert_names_hint")}
          ><input type="checkbox" .checked=${t.alert_names!==!1} @change=${n=>e({alert_names:n.target.checked})} />
          ${this.t("alert_names")}</label
        >
        <label class="fp3d-check fp3d-wide" title=${this.t("alert_unavailable_hint")}
          ><input type="checkbox" .checked=${!!t.alert_unavailable} @change=${n=>e({alert_unavailable:n.target.checked})} />
          ${this.t("alert_unavailable")}</label
        >
        ${this.hass?m`${this.entitySelect(this.t("outage_entity"),t.outage_entity??null,void 0,this.entityOptions(this.isOutageChoice),n=>e({outage_entity:n==="none"?null:n}))}
              <p class="fp3d-sub fp3d-wide">${this.t("outage_entity_hint")}</p>`:b}
        <label class="fp3d-check fp3d-wide" title=${this.t("sun_patches_hint")}
          ><input type="checkbox" .checked=${t.sun_patches!==!1} @change=${n=>e({sun_patches:n.target.checked})} />
          ${this.t("sun_patches")}</label
        >
        <label class="fp3d-check fp3d-wide" title=${this.t("sky_hint")}
          ><input type="checkbox" .checked=${t.sky!==!1} @change=${n=>e({sky:n.target.checked})} />
          ${this.t("sky")}</label
        >
        <label class="fp3d-check fp3d-wide" title=${this.t("flyin_hint")}
          ><input type="checkbox" .checked=${!!t.flyin} @change=${n=>e({flyin:n.target.checked||void 0})} />
          ${this.t("flyin")}</label
        >
        <label class="fp3d-check fp3d-wide" title=${this.t("sun_shadow_hint")}
          ><input type="checkbox" .checked=${t.sun_shadow!==!1} @change=${n=>e({sun_shadow:n.target.checked})} />
          ${this.t("sun_shadow")}</label
        >
        ${t.sun_shadow!==!1?m`<label class="fp3d-field fp3d-wide" title=${this.t("sun_arc_hint")}
              >${this.t("sun_arc")}
              <select @change=${n=>e({sun_arc:n.target.value==="plot"?"plot":null})}>
                <option value="house" ?selected=${t.sun_arc!=="plot"}>${this.t("sun_arc_house")}</option>
                <option value="plot" ?selected=${t.sun_arc==="plot"}>${this.t("sun_arc_plot")}</option>
              </select></label
            >`:b}
        <label class="fp3d-check fp3d-wide" title=${this.t("tap_in_room_hint")}
          ><input type="checkbox" .checked=${!!t.tap_in_room} @change=${n=>e({tap_in_room:n.target.checked})} />
          ${this.t("tap_in_room")}</label
        >
        <label class="fp3d-check fp3d-wide" title=${this.t("window_glow_hint")}
          ><input type="checkbox" .checked=${t.window_glow!==!1} @change=${n=>e({window_glow:n.target.checked})} />
          ${this.t("window_glow")}</label
        >
      </div>
      <p class="fp3d-sub">${this.t("weather_entity_hint")}</p>
    </details>`}static styles=[Ft,Qt,wt`
      :host {
        display: block;
        height: 100%;
      }
      .fp3d-editor {
        position: relative;
        display: grid;
        grid-template-columns: 1fr var(--fp3d-side-w, 320px);
        height: 100%;
        min-height: 0;
      }
      .fp3d-editor:has(> .fp3d-side-strip) {
        grid-template-columns: 1fr 52px;
      }
      .fp3d-side-strip {
        padding: 10px 6px;
        gap: 8px;
        align-items: center;
      }
      .fp3d-strip-btn {
        width: 40px;
        height: 40px;
        border: 1px solid var(--fp3d-line);
        border-radius: 12px;
        background: var(--fp3d-chrome);
        color: var(--fp3d-text);
        font-size: 18px;
        cursor: pointer;
      }
      .fp3d-strip-hot {
        border-color: var(--fp3d-accent);
        color: var(--fp3d-accent);
      }
      .fp3d-side-overlay {
        position: absolute;
        top: 0;
        right: 0;
        bottom: 0;
        width: min(var(--fp3d-side-w, 340px), 60%);
        /* open over the 3D pane: above the toolbar too, so its buttons never sit on the sidebar's */
        z-index: 30;
        box-shadow: -12px 0 32px rgba(0, 0, 0, 0.45);
      }
      .fp3d-pin-row {
        display: flex;
        gap: 8px;
        justify-content: flex-end;
      }
      .fp3d-3d-size {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        color: var(--fp3d-muted);
        font-size: 12px;
      }
      .fp3d-3d-size input {
        width: 58px;
        padding: 4px 6px;
        font: inherit;
        color: var(--fp3d-text);
        background: var(--fp3d-chrome-solid);
        border: 1px solid var(--fp3d-line);
        border-radius: 8px;
      }
      .fp3d-3d-select {
        font: inherit;
        color: var(--fp3d-text);
        background: var(--fp3d-chrome-solid);
        border: 1px solid var(--fp3d-line);
        border-radius: 999px;
        padding: 4px 10px;
      }
      .fp3d-editor.fp3d-narrow {
        grid-template-columns: 1fr;
        grid-template-rows: minmax(360px, 62vh) auto;
        height: auto;
      }
      .fp3d-main {
        /* nothing of the plan column reaches over the sidebar (its menus still hang down) */
        overflow-x: clip;
        display: grid;
        grid-template-rows: auto 1fr;
        /* the column never grows with a wide toolbar (that would push the plan under the sidebar) */
        grid-template-columns: minmax(0, 1fr);
        min-height: 0;
        min-width: 0;
      }
      .fp3d-toolbar {
        position: relative;
        /* its menus open over the plan below */
        z-index: 20;
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        align-items: center;
        padding: 10px 12px;
      }
      .fp3d-pick-tip {
        position: absolute;
        z-index: 5;
        transform: translateX(-50%);
        white-space: nowrap;
        padding: 8px 12px;
        border-radius: 10px;
        background: var(--fp3d-accent);
        color: var(--fp3d-accent-text);
        font-weight: 700;
        font-size: 13px;
        box-shadow: 0 6px 22px rgba(0, 0, 0, 0.45), 0 0 16px rgba(55, 224, 255, 0.45);
        cursor: pointer;
        animation: fp3d-tip-in 0.18s ease-out;
      }
      .fp3d-pick-tip::before {
        content: "";
        position: absolute;
        left: 50%;
        top: -6px;
        margin-left: -6px;
        border: 6px solid transparent;
        border-top: 0;
        border-bottom-color: var(--fp3d-accent);
      }
      @keyframes fp3d-tip-in {
        from {
          opacity: 0;
          transform: translate(-50%, -4px);
        }
      }
      /* the tool row scrolls sideways when it is wider than the plan (it must never push into the sidebar) */
      .fp3d-toolbar > .fp3d-seg {
        max-width: 100%;
        overflow-x: auto;
        scrollbar-width: none;
      }
      .fp3d-toolbar > .fp3d-seg::-webkit-scrollbar {
        display: none;
      }
      .fp3d-toolbar > .fp3d-seg > button {
        flex: none;
      }
      .fp3d-warn {
        color: var(--fp3d-warm);
        font-size: 12.5px;
      }
      .fp3d-warn-btn {
        border: none;
        background: none;
        padding: 0;
        font: inherit;
        font-size: 12.5px;
        text-align: left;
        cursor: pointer;
        text-decoration: underline dotted;
      }
      .fp3d-picture-group {
        display: grid;
        gap: 6px;
        margin: 6px 0 10px;
        padding: 8px;
        border: 1px solid var(--fp3d-line);
        border-radius: 10px;
      }
      .fp3d-picture-group > select {
        min-width: 0;
      }
      .fp3d-picture-row {
        display: grid;
        grid-template-columns: 1fr auto auto;
        gap: 6px;
        align-items: center;
        padding: 6px;
        border-radius: 8px;
        background: color-mix(in srgb, var(--fp3d-line) 40%, transparent);
      }
      .fp3d-picture-row input[type="url"] {
        grid-column: 1 / -1;
        min-width: 0;
      }
      .fp3d-picture-row > .fp3d-sub,
      .fp3d-picture-row > .fp3d-picture-camera {
        grid-column: 1 / -1;
      }
      .fp3d-picture-row.fp3d-rule-hit {
        outline: 1px solid var(--fp3d-accent);
      }
      .fp3d-rule-now {
        grid-column: 1 / -1;
      }
      .fp3d-rule-hit {
        color: var(--fp3d-accent);
      }
      .fp3d-picture-reuse {
        grid-column: 1 / -1;
        display: flex;
        flex-wrap: wrap;
        gap: 4px;
      }
      .fp3d-picture-reuse-btn {
        padding: 2px;
        border: 1px solid var(--fp3d-line);
        border-radius: 6px;
        background: var(--fp3d-chrome-solid);
        cursor: pointer;
      }
      .fp3d-picture-reuse-btn img {
        display: block;
        height: 28px;
        max-width: 60px;
        object-fit: contain;
      }
      .fp3d-picture-reuse-btn:hover {
        border-color: var(--fp3d-accent);
      }
      .fp3d-picture-thumb {
        max-height: 60px;
        max-width: 100%;
        border-radius: 6px;
        justify-self: start;
      }
      .fp3d-picture-pick {
        justify-self: start;
      }
      .fp3d-parking-row {
        display: flex;
        gap: 6px;
        align-items: center;
        margin: 4px 0;
      }
      .fp3d-parking-row input,
      .fp3d-parking-row select {
        flex: 1;
        min-width: 0;
      }
      .fp3d-stage-pair {
        display: flex;
        min-height: 0;
        min-width: 0;
      }
      .fp3d-stage-pair > .fp3d-canvas-wrap {
        flex: 1 1 var(--fp3d-split, 55%);
        min-width: 0;
      }
      .fp3d-split > .fp3d-canvas-wrap {
        flex: 0 0 var(--fp3d-split, 55%);
      }
      .fp3d-split-handle {
        flex: 0 0 8px;
        cursor: col-resize;
        background: var(--fp3d-line);
        touch-action: none;
      }
      .fp3d-split-handle:hover {
        background: var(--fp3d-accent);
      }
      .fp3d-editor-3d {
        position: relative;
        overflow: hidden;
        flex: 1 1 0;
        min-width: 240px;
        min-height: 0;
        border-left: 1px solid var(--fp3d-line);
        container-type: size;
        container-name: fp3d;
      }
      .fp3d-editor-3d fp3d-view3d {
        display: block;
        height: 100%;
      }
      .fp3d-3d-walls {
        position: absolute;
        top: 10px;
        left: 10px;
        z-index: 3;
      }
      .fp3d-style-studio {
        display: grid;
        gap: 12px;
      }
      .fp3d-style-preview {
        position: relative;
        height: 280px;
        border-radius: 12px;
        overflow: hidden;
        border: 1px solid var(--fp3d-line);
      }
      .fp3d-style-preview fp3d-view3d {
        position: absolute;
        inset: 0;
      }
      .fp3d-workshop {
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        align-items: start;
      }
      .fp3d-workshop > .fp3d-style-preview {
        position: sticky;
        top: 0;
        z-index: 1;
        height: min(68vh, 620px);
      }
      .fp3d-style-group {
        display: grid;
        gap: 4px;
      }
      .fp3d-style-tiles {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .fp3d-style-tile {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 6px 10px;
        border-radius: 10px;
        border: 1px solid var(--fp3d-line);
        background: rgba(255, 255, 255, 0.04);
        color: var(--fp3d-text);
        font: inherit;
        font-size: 13px;
        cursor: pointer;
      }
      .fp3d-style-tile[aria-pressed="true"] {
        border-color: var(--fp3d-accent);
        background: rgba(55, 224, 255, 0.12);
      }
      .fp3d-style-dot {
        width: 16px;
        height: 16px;
        border-radius: 50%;
        border: 1px solid var(--fp3d-line);
      }
      .fp3d-style3d {
        margin-left: 6px;
        background: var(--fp3d-chrome-solid);
        color: var(--fp3d-text);
        border: 1px solid var(--fp3d-line);
        border-radius: 10px;
        padding: 4px 6px;
        font: inherit;
        font-size: 12px;
        max-width: 170px;
      }
      .fp3d-wall-all {
        display: flex;
        align-items: center;
        gap: 8px;
        margin: 2px 0 4px;
      }
      .fp3d-wall-all span {
        flex: 1;
      }
      .fp3d-wall-all input[type="color"],
      .fp3d-wall-colour input[type="color"] {
        width: 40px;
        height: 30px;
        padding: 0;
        border: 1px solid var(--fp3d-line);
        border-radius: 8px;
        background: none;
        cursor: pointer;
      }
      .fp3d-wall-colour {
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }
      .fp3d-wall-colour-own input[type="color"] {
        border-color: var(--fp3d-accent);
      }
      .fp3d-swatches {
        display: flex;
        flex-wrap: wrap;
        gap: 5px;
        margin: 2px 0 6px;
      }
      .fp3d-swatch {
        width: 28px;
        height: 22px;
        border-radius: 6px;
        border: 1px solid var(--fp3d-line);
        cursor: pointer;
      }
      .fp3d-3d-bar {
        position: absolute;
        left: 50%;
        bottom: 12px;
        transform: translateX(-50%);
        z-index: 3;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: center;
        gap: 8px;
        max-width: calc(100% - 24px);
        padding: 6px 8px 6px 14px;
        border-radius: 999px;
        background: var(--fp3d-chrome);
        box-shadow: var(--fp3d-shadow);
        font-size: 13px;
      }
      .fp3d-danger-chip {
        color: var(--fp3d-danger, #ff6b7a);
      }
      .fp3d-narrow .fp3d-stage-pair.fp3d-split {
        flex-direction: column;
      }
      .fp3d-narrow .fp3d-split > .fp3d-canvas-wrap {
        flex: 1 1 auto;
      }
      .fp3d-narrow .fp3d-editor-3d {
        flex: 0 0 42%;
        min-width: 0;
        border-left: none;
        border-top: 1px solid var(--fp3d-line);
      }
      .fp3d-canvas-wrap {
        position: relative;
        min-height: 0;
        overflow: hidden;
        background: radial-gradient(ellipse at 50% 35%, var(--fp3d-bg2), var(--fp3d-bg) 75%);
      }
      svg.fp3d-plan {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        touch-action: none;
        user-select: none;
        -webkit-user-select: none;
        cursor: default;
      }
      svg.fp3d-tool-rect,
      svg.fp3d-tool-polygon {
        cursor: crosshair;
      }
      .fp3d-grid-minor {
        stroke: rgba(55, 224, 255, 0.05);
        stroke-width: 1;
      }
      .fp3d-grid-major {
        stroke: rgba(91, 124, 255, 0.16);
        stroke-width: 1;
      }
      .fp3d-origin {
        fill: rgba(91, 124, 255, 0.5);
      }
      .fp3d-ghost {
        fill: none;
        stroke: rgba(138, 155, 184, 0.35);
        stroke-dasharray: 4 4;
      }
      .fp3d-wall {
        fill: #1b2a47;
      }
      .fp3d-wall-ext {
        fill: #22345a;
      }
      .fp3d-room {
        fill: rgba(55, 224, 255, 0.05);
        stroke: rgba(55, 224, 255, 0.75);
        stroke-width: 1.5;
        stroke-linejoin: round;
        cursor: pointer;
      }
      .fp3d-room:hover {
        fill: rgba(55, 224, 255, 0.09);
      }
      .fp3d-room-sel {
        fill: rgba(55, 224, 255, 0.14);
        stroke: var(--fp3d-accent);
        stroke-width: 2.5;
      }
      .fp3d-room-name {
        fill: var(--fp3d-text);
        font: 600 13px var(--fp3d-title-font);
        text-anchor: middle;
      }
      .fp3d-label-grip {
        cursor: move;
      }
      .fp3d-label-grip circle:not(.fp3d-hit) {
        fill: var(--fp3d-accent);
        stroke: none;
      }
      .fp3d-label-grip path {
        stroke: var(--fp3d-accent-text, #001);
        stroke-width: 1.6;
      }
      .fp3d-room-area {
        fill: var(--fp3d-muted);
        font: 500 11.5px var(--fp3d-font);
        text-anchor: middle;
        font-variant-numeric: tabular-nums;
      }
      .fp3d-dim {
        fill: var(--fp3d-accent);
        font: 600 11.5px var(--fp3d-font);
        text-anchor: middle;
        font-variant-numeric: tabular-nums;
        paint-order: stroke;
        stroke: var(--fp3d-bg);
        stroke-width: 3px;
      }
      .fp3d-vertex circle:not(.fp3d-hit) {
        fill: var(--fp3d-bg);
        stroke: var(--fp3d-accent);
        stroke-width: 2;
      }
      .fp3d-vertex-sel circle:not(.fp3d-hit) {
        fill: var(--fp3d-accent);
      }
      .fp3d-vertex,
      .fp3d-mid {
        cursor: grab;
      }
      .fp3d-hit {
        fill: transparent;
      }
      .fp3d-mid circle:not(.fp3d-hit) {
        fill: rgba(91, 124, 255, 0.35);
        stroke: var(--fp3d-soft);
      }
      .fp3d-mid path {
        stroke: var(--fp3d-text);
        stroke-width: 1.5;
      }
      .fp3d-draft {
        fill: rgba(255, 181, 71, 0.08);
        stroke: var(--fp3d-warm);
        stroke-width: 2;
        stroke-dasharray: 6 4;
      }
      polyline.fp3d-draft {
        fill: none;
      }
      .fp3d-draft-pt {
        fill: var(--fp3d-warm);
      }
      .fp3d-draft-first {
        fill: transparent;
        stroke: var(--fp3d-warm);
        stroke-width: 2;
      }
      .fp3d-cursor {
        fill: var(--fp3d-warm);
      }
      .fp3d-guide {
        stroke: rgba(255, 95, 210, 0.55);
        stroke-dasharray: 3 5;
      }
      .fp3d-snap {
        fill: none;
        stroke: #ff5fd2;
        stroke-width: 2;
      }
      .fp3d-hint {
        position: absolute;
        left: 12px;
        right: 12px;
        bottom: 8px;
        margin: 0;
        font-size: 12px;
        color: var(--fp3d-muted);
        pointer-events: none;
      }
      .fp3d-side-grip {
        position: absolute;
        left: 0;
        top: 0;
        bottom: 0;
        width: 8px;
        cursor: col-resize;
        touch-action: none;
        z-index: 2;
      }
      .fp3d-side-grip:hover {
        background: linear-gradient(90deg, rgba(55, 224, 255, 0.35), transparent);
      }
      .fp3d-side {
        border-left: 1px solid var(--fp3d-line);
        background: var(--fp3d-chrome-solid);
        overflow-y: auto;
        padding: 12px 14px 24px;
        display: flex;
        flex-direction: column;
        gap: 18px;
        min-height: 0;
      }
      /* the grip's containing block; the overlay keeps its absolute position (#658: "position: relative" on
         every side bar made the unpinned bar a third grid cell, which pushed the plan and the 3D pane aside) */
      .fp3d-side:not(.fp3d-side-overlay) {
        position: relative;
        z-index: 7;
      }
      .fp3d-narrow .fp3d-side {
        border-left: none;
        border-top: 1px solid var(--fp3d-line);
      }
      h3,
      summary {
        margin: 0 0 8px;
        font-size: 11.5px;
        text-transform: uppercase;
        letter-spacing: 0.06em;
        color: var(--fp3d-muted);
        font-weight: 600;
      }
      summary {
        cursor: pointer;
        margin: 0;
      }
      details[open] > summary {
        margin-bottom: 8px;
      }
      .fp3d-floor-list,
      .fp3d-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .fp3d-floor-list .fp3d-chip {
        box-shadow: none;
        border: 1px solid var(--fp3d-line);
      }
      .fp3d-form {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 10px;
        margin-top: 10px;
      }
      .fp3d-wide {
        grid-column: 1 / -1;
      }
      .fp3d-room-list {
        display: grid;
        gap: 2px;
      }
      .fp3d-row {
        display: flex;
        justify-content: space-between;
        gap: 8px;
        font: inherit;
        color: var(--fp3d-text);
        background: none;
        border: none;
        border-bottom: 1px solid var(--fp3d-line);
        padding: 9px 2px;
        cursor: pointer;
        text-align: left;
      }
      .fp3d-row:hover {
        color: var(--fp3d-accent);
      }
      .fp3d-finish {
        margin: 6px 0;
      }
      .fp3d-finish summary {
        cursor: pointer;
        font-weight: 600;
      }
      .fp3d-finish-row {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 5px;
        margin: 6px 0;
      }
      .fp3d-finish-label {
        width: 64px;
        font-size: 12px;
        color: var(--fp3d-muted);
      }
      .fp3d-swatch {
        width: 22px;
        height: 22px;
        padding: 0;
        border-radius: 50%;
        border: 2px solid rgba(255, 255, 255, 0.18);
        cursor: pointer;
      }
      .fp3d-swatch.on {
        border-color: var(--fp3d-accent);
        box-shadow: 0 0 0 2px rgba(55, 224, 255, 0.35);
      }
      .fp3d-swatch-own {
        background: conic-gradient(#8e97a5 0 25%, #a67a52 0 50%, #edebe7 0 75%, #4a4f58 0);
      }
      .fp3d-swatch-pick {
        width: 26px;
        height: 24px;
        padding: 0;
        border: 0;
        background: none;
      }
      .fp3d-check {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 13px;
        color: var(--fp3d-muted);
      }
      .fp3d-check.fp3d-indent {
        padding-left: 22px;
      }
      .fp3d-check input {
        accent-color: var(--fp3d-accent);
      }
      .fp3d-meter rect {
        fill: #2a2a10;
        stroke: #ffc633;
        stroke-width: 1.5;
      }
      .fp3d-meter path {
        fill: #ffc633;
      }
      .fp3d-packages {
        display: grid;
        gap: 6px;
        margin-top: 10px;
      }
      .fp3d-packages .fp3d-btn {
        display: grid;
        text-align: left;
        gap: 2px;
      }
      .fp3d-packages .fp3d-btn span {
        font-weight: 400;
        font-size: 12px;
        color: var(--fp3d-muted);
      }
      .fp3d-arrows {
        display: grid;
        grid-template-columns: repeat(3, 52px);
        grid-template-areas: ". up ." "left . right" ". down .";
        gap: 6px;
        justify-content: center;
      }
      .fp3d-arrows .fp3d-btn {
        font-size: 20px;
        padding: 6px 0;
      }
      .fp3d-arrow-up {
        grid-area: up;
      }
      .fp3d-arrow-left {
        grid-area: left;
      }
      .fp3d-arrow-right {
        grid-area: right;
      }
      .fp3d-arrow-down {
        grid-area: down;
      }
      .fp3d-measure-list {
        margin: 8px 0;
        padding-left: 22px;
        color: var(--fp3d-muted);
        font-size: 13px;
        font-variant-numeric: tabular-nums;
      }
      .fp3d-library {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(118px, 1fr));
        gap: 6px;
        margin-top: 8px;
      }
      .fp3d-library .fp3d-btn {
        font-weight: 500;
        font-size: 13px;
      }
      /* the background picture while it is edited: a dashed frame and a corner handle */
      .fp3d-bg-frame {
        fill: none;
        stroke: var(--fp3d-accent);
        stroke-width: 1.5;
        stroke-dasharray: 6 4;
        pointer-events: none;
      }
      .fp3d-bg-handle {
        fill: var(--fp3d-accent);
        stroke: #041018;
        stroke-width: 2;
        cursor: nwse-resize;
      }
      .fp3d-furn-body {
        fill: rgba(91, 124, 255, 0.1);
        stroke: rgba(91, 124, 255, 0.55);
        stroke-width: 1.2;
        vector-effect: non-scaling-stroke;
        cursor: grab;
      }
      .fp3d-furn-sym * {
        fill: none;
        stroke: rgba(150, 175, 255, 0.55);
        stroke-width: 1;
        vector-effect: non-scaling-stroke;
        pointer-events: none;
      }
      .fp3d-furn-sym .fp3d-sym-fill {
        fill: rgba(91, 124, 255, 0.28);
      }
      .fp3d-furn-sym .fp3d-sym-strong {
        stroke: var(--fp3d-accent);
        stroke-width: 2;
      }
      .fp3d-out polygon {
        fill: rgba(91, 124, 255, 0.06);
        stroke: rgba(91, 124, 255, 0.4);
        stroke-width: 1;
        stroke-dasharray: 4 3;
        cursor: grab;
      }
      .fp3d-out-lawn polygon,
      .fp3d-out-bed polygon,
      .fp3d-out-wild polygon,
      .fp3d-out-hedge polygon {
        fill: rgba(61, 224, 160, 0.1);
        stroke: rgba(61, 224, 160, 0.5);
      }
      .fp3d-out-pool polygon {
        fill: rgba(55, 224, 255, 0.18);
        stroke: var(--fp3d-accent);
      }
      .fp3d-out-terrace polygon {
        fill: rgba(150, 130, 255, 0.12);
      }
      .fp3d-free-wall {
        cursor: grab;
      }
      .fp3d-vertex-no {
        fill: var(--fp3d-accent);
        font-size: 11px;
        font-weight: 700;
        pointer-events: none;
      }
      /* the opt-in local diagnostics: the exact statistics stored here */
      .fp3d-wv.fp3d-diag {
        width: min(640px, 100%);
        grid-template-rows: auto minmax(0, 1fr) auto auto;
      }
      .fp3d-diag-json {
        margin: 0;
        overflow: auto;
        padding: 10px;
        border-radius: 10px;
        background: rgba(0, 0, 0, 0.3);
        font-size: 12px;
        line-height: 1.4;
        white-space: pre;
      }
      /* the wall view: a room's wall from the front, furniture on it to slide along and up */
      .fp3d-wv-veil {
        position: fixed;
        inset: 0;
        z-index: 60;
        display: grid;
        place-items: center;
        padding: 16px;
        background: rgba(3, 6, 12, 0.6);
      }
      .fp3d-wv {
        width: min(1100px, 100%);
        max-height: calc(100vh - 32px);
        display: grid;
        grid-template-rows: auto minmax(0, 1fr) auto;
        gap: 10px;
        padding: 14px 16px;
        border-radius: 16px;
        background: var(--fp3d-chrome-solid);
        border: 1px solid var(--fp3d-line);
        box-shadow: var(--fp3d-shadow);
        outline: none;
      }
      .fp3d-wv-head,
      .fp3d-wv-foot {
        display: flex;
        align-items: center;
        gap: 10px;
        flex-wrap: wrap;
      }
      .fp3d-wv-foot .fp3d-field {
        width: 170px;
      }
      .fp3d-wv-grow {
        flex: 1;
      }
      .fp3d-pipe-end circle:not(.fp3d-hit) {
        fill: none;
        stroke: var(--fp3d-warm);
        stroke-width: 2;
        stroke-dasharray: 3 2;
      }
      .fp3d-pipe-end {
        cursor: pointer;
      }
      .fp3d-pool-joint {
        fill: #8a929c;
        stroke: var(--fp3d-bg, #0b1220);
        stroke-width: 1.5;
        pointer-events: none;
      }
      .fp3d-wv-node circle {
        fill: rgba(55, 224, 255, 0.12);
        stroke: var(--fp3d-accent);
        stroke-width: 0.012;
        stroke-dasharray: 0.03 0.02;
      }
      .fp3d-wv-node text {
        fill: var(--fp3d-accent);
        font-size: 0.055px;
        font-weight: 700;
        text-anchor: middle;
      }
      .fp3d-wv-hole-mark circle {
        fill: #0b1220;
        stroke: var(--fp3d-warm);
        stroke-dasharray: none;
        stroke-width: 0.02;
      }
      .fp3d-wv-hole-mark text {
        fill: var(--fp3d-warm);
      }
      .fp3d-pc-veil {
        z-index: 70;
      }
      .fp3d-pc {
        width: min(760px, 100%);
        max-height: calc(100vh - 32px);
        overflow: auto;
        display: grid;
        gap: 12px;
        padding: 14px 16px;
        border-radius: 16px;
        background: var(--fp3d-chrome-solid);
        border: 1px solid var(--fp3d-line);
        box-shadow: var(--fp3d-shadow);
        outline: none;
      }
      .fp3d-pc-title {
        font-size: 17px;
      }
      .fp3d-pc-name {
        font: inherit;
        font-size: 17px;
        font-weight: 700;
        padding: 4px 8px;
        border-radius: 8px;
        border: 1px solid var(--fp3d-line);
        background: transparent;
        color: inherit;
        min-width: 0;
        flex: 1;
        max-width: 320px;
      }
      .fp3d-pc-body {
        display: grid;
        grid-template-columns: 220px minmax(0, 1fr);
        gap: 14px;
        align-items: start;
      }
      @media (max-width: 640px) {
        .fp3d-pc-body {
          grid-template-columns: 1fr;
        }
      }
      .fp3d-pc-draw {
        width: 100%;
        border-radius: 12px;
        background: rgba(120, 170, 255, 0.05);
        border: 1px solid var(--fp3d-line);
      }
      .fp3d-pc-body-shape {
        fill: #2a313a;
        stroke: #8a929c;
        stroke-width: 2;
      }
      .fp3d-pc-fan {
        fill: none;
        stroke: #8a929c;
        stroke-width: 2;
        stroke-dasharray: 6 4;
      }
      .fp3d-pc-wall {
        fill: rgba(120, 170, 255, 0.18);
        stroke: var(--fp3d-line);
      }
      .fp3d-pc-side {
        fill: var(--fp3d-muted);
        font-size: 11px;
        text-anchor: middle;
      }
      .fp3d-pc-stub line {
        stroke: #8a929c;
        stroke-width: 10;
        stroke-dasharray: 6 4;
      }
      .fp3d-pc-stub circle {
        fill: #0b1220;
        stroke: var(--fp3d-warm);
        stroke-width: 2;
        stroke-dasharray: 3 2;
      }
      .fp3d-pc-stub {
        cursor: pointer;
      }
      .fp3d-pc-stub.fp3d-on line {
        stroke: #8a929c;
        stroke-dasharray: none;
      }
      .fp3d-pc-stub.fp3d-on circle {
        fill: var(--fp3d-accent);
        stroke: var(--fp3d-accent);
        stroke-dasharray: none;
      }
      .fp3d-pc-label {
        fill: var(--fp3d-text, #dfe7f5);
        font-size: 11px;
        font-weight: 700;
        text-anchor: middle;
      }
      .fp3d-pc-rows {
        display: grid;
        gap: 8px;
      }
      .fp3d-pc-row {
        display: grid;
        grid-template-columns: 110px minmax(0, 1fr);
        gap: 8px;
        padding: 8px 10px;
        border-radius: 10px;
        border: 1px dashed var(--fp3d-line);
      }
      .fp3d-pc-row.fp3d-on {
        border-style: solid;
        border-color: rgba(55, 224, 255, 0.45);
      }
      .fp3d-pc-conns,
      .fp3d-pc-join {
        display: grid;
        gap: 6px;
      }
      .fp3d-pc-conn {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
      }
      .fp3d-pc-tools {
        display: inline-flex;
        gap: 6px;
        margin-left: auto;
      }
      .fp3d-pc-chain {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
      }
      .fp3d-pc-arrow {
        color: var(--fp3d-accent);
        font-weight: 800;
      }
      .fp3d-pc-tile {
        font: inherit;
        font-size: 13px;
        padding: 6px 10px;
        border-radius: 10px;
        border: 1px solid var(--fp3d-line);
        background: rgba(255, 255, 255, 0.05);
        color: var(--fp3d-text);
      }
      button.fp3d-pc-tile {
        cursor: pointer;
      }
      .fp3d-pc-tile i {
        font-style: normal;
        opacity: 0.6;
        margin-left: 4px;
      }
      .fp3d-pc-start {
        border-color: var(--fp3d-accent);
        color: var(--fp3d-accent);
        font-weight: 700;
      }
      .fp3d-pc-stop {
        border-color: #2f8cff;
      }
      .fp3d-pc-end {
        background: var(--fp3d-accent);
        border-color: var(--fp3d-accent);
        color: var(--fp3d-accent-text);
        font-weight: 700;
      }
      .fp3d-pc-next {
        border-style: dashed;
        color: var(--fp3d-muted);
      }
      .fp3d-pc-steps {
        display: grid;
        gap: 6px;
        padding-top: 4px;
        border-top: 1px solid var(--fp3d-line);
      }
      .fp3d-pc-target {
        border-color: rgba(55, 224, 255, 0.45);
      }
      .fp3d-pc-join {
        padding: 10px;
        border-radius: 10px;
        background: rgba(120, 170, 255, 0.05);
      }
      .fp3d-pc-step {
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: var(--fp3d-muted);
        margin-top: 4px;
      }
      .fp3d-pc-group {
        display: grid;
        gap: 4px;
      }
      .fp3d-pc-glabel {
        font-size: 12px;
        color: var(--fp3d-muted);
      }
      .fp3d-pc-picks {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .fp3d-pc-pick {
        font: inherit;
        font-size: 13px;
        padding: 6px 10px;
        border-radius: 10px;
        border: 1px solid var(--fp3d-line);
        background: rgba(255, 255, 255, 0.04);
        color: var(--fp3d-text);
        cursor: pointer;
      }
      .fp3d-pc-pick:hover {
        border-color: var(--fp3d-accent);
      }
      .fp3d-pc-pick.fp3d-on {
        background: var(--fp3d-accent);
        border-color: var(--fp3d-accent);
        color: var(--fp3d-accent-text);
        font-weight: 700;
      }
      .fp3d-pc-hole {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
        font-size: 13px;
      }
      .fp3d-pc-hole > span {
        min-width: 120px;
      }
      .fp3d-pc-via {
        border-style: dashed;
        color: var(--fp3d-muted);
      }
      .fp3d-pc-open {
        border-style: dashed;
      }
      .fp3d-joint-name {
        flex: 1;
        min-width: 90px;
        font: inherit;
        font-size: 13px;
        padding: 3px 6px;
        border-radius: 6px;
        border: 1px solid var(--fp3d-line);
        background: transparent;
        color: inherit;
      }
      .fp3d-ports {
        display: inline-flex;
        flex-wrap: wrap;
        gap: 3px;
      }
      .fp3d-ports i {
        font-style: normal;
        font-size: 10px;
        padding: 1px 5px;
        border-radius: 6px;
        border: 1px dashed var(--fp3d-line);
        color: var(--fp3d-muted);
      }
      .fp3d-ports i.fp3d-on {
        border-style: solid;
        border-color: var(--fp3d-accent);
        color: var(--fp3d-accent);
      }
      .fp3d-chips {
        display: flex;
        flex-wrap: wrap;
        gap: 4px;
        margin-top: 4px;
      }
      .fp3d-chip {
        font: inherit;
        font-size: 12px;
        padding: 3px 8px;
        border-radius: 10px;
        border: 1px solid var(--fp3d-accent);
        background: transparent;
        color: var(--fp3d-accent);
        cursor: pointer;
      }
      .fp3d-wv-node {
        pointer-events: none;
      }
      .fp3d-wv-joint {
        pointer-events: auto;
        cursor: move;
      }
      .fp3d-wv-run line {
        stroke: #8a929c;
        stroke-width: 0.05;
        stroke-linecap: round;
        cursor: pointer;
      }
      .fp3d-wv-run line.fp3d-wv-under {
        stroke: #5a616b;
        stroke-dasharray: 0.06 0.05;
      }
      .fp3d-wv-run-sel line {
        stroke: var(--fp3d-accent);
      }
      .fp3d-wv-runpt {
        fill: var(--fp3d-bg, #0b1220);
        stroke: var(--fp3d-accent);
        stroke-width: 0.012;
        cursor: move;
      }
      .fp3d-wv-runpt.fp3d-on {
        fill: var(--fp3d-accent);
      }
      .fp3d-wv-fitmode .fp3d-wv-run line {
        cursor: copy;
        stroke-width: 0.05 !important;
      }
      .fp3d-wv-fitmode .fp3d-wv-run line:hover {
        stroke: #ffb547 !important;
      }
      .fp3d-tech-step {
        border: 1px solid #ffb547;
        background: rgba(255, 181, 71, 0.1);
        border-radius: 10px;
        padding: 8px 10px;
        font-size: 12.5px;
        line-height: 1.35;
      }
      .fp3d-tech-step b {
        display: block;
        color: #ffb547;
        font-size: 11px;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        margin-bottom: 2px;
      }
      .fp3d-tech-step.fp3d-done {
        border-color: #4dff9a;
        background: rgba(77, 255, 154, 0.08);
      }
      .fp3d-tech-step.fp3d-done b {
        color: #4dff9a;
      }
      .fp3d-wv-dry line {
        stroke-dasharray: 0.04 0.03;
      }
      .fp3d-wv-erase {
        cursor: not-allowed;
      }
      .fp3d-wv-erase .fp3d-wv-run:hover line,
      .fp3d-wv-erase .fp3d-wv-valve:hover circle,
      .fp3d-wv-erase .fp3d-wv-sight:hover,
      .fp3d-wv-erase .fp3d-wv-joint:hover circle {
        stroke: #ff4d6d;
      }
      .fp3d-tech-step.fp3d-tech-erasing {
        border-color: #ff4d6d;
        background: rgba(255, 77, 109, 0.12);
      }
      .fp3d-tech-undo {
        justify-self: start;
      }
      .fp3d-tech-kit .fp3d-tech-pen {
        display: grid;
        grid-template-columns: 1fr 1fr 1fr;
      }
      .fp3d-tech-kit .fp3d-tech-pen button {
        display: grid;
        justify-items: center;
        gap: 2px;
        padding: 6px 2px;
        font-size: 0.82em;
        white-space: nowrap;
      }
      .fp3d-tech-feed {
        display: flex;
        gap: 8px;
        align-items: center;
      }
      .fp3d-tech-feed i {
        font-style: normal;
      }
      .fp3d-tech-feed small {
        margin-left: auto;
        color: #4dff9a;
      }
      .fp3d-tech-feed.fp3d-on {
        opacity: 0.75;
      }
      .fp3d-tech-ok {
        color: #4dff9a;
        font-weight: 600;
      }
      .fp3d-tech-issues {
        color: #ffb547;
        font-size: 12.5px;
      }
      .fp3d-wv-end {
        fill: none;
        stroke: var(--fp3d-warm);
        stroke-width: 0.012;
        stroke-dasharray: 0.02 0.015;
      }
      .fp3d-wv-valve circle {
        fill: #3c4148;
        stroke: #2f8cff;
        stroke-width: 0.012;
        cursor: grab;
      }
      .fp3d-wv-valve line {
        stroke: #2f8cff;
        stroke-width: 0.025;
        stroke-linecap: round;
        pointer-events: none;
      }
      .fp3d-wv-shut circle {
        stroke: #ff5a6e;
      }
      .fp3d-wv-sight {
        fill: rgba(140, 220, 255, 0.55);
        stroke: #4a4f56;
        stroke-width: 0.012;
        cursor: pointer;
      }
      .fp3d-wv-stroke {
        stroke-dasharray: 0.08 0.05;
        opacity: 0.55;
      }
      .fp3d-tech-ask {
        display: grid;
        gap: 4px;
        padding: 8px;
        margin-bottom: 6px;
        border: 1px solid var(--fp3d-accent);
        border-radius: 8px;
        background: rgba(91, 124, 255, 0.08);
      }
      .fp3d-tech-ask b {
        font-size: 12.5px;
      }
      .fp3d-wv-draft {
        fill: none;
        stroke: var(--fp3d-accent);
        stroke-width: 0.05;
        stroke-linecap: round;
        stroke-linejoin: round;
        opacity: 0.8;
        pointer-events: none;
      }
      .fp3d-wv-rubber {
        stroke-dasharray: 0.05 0.04;
        opacity: 0.5;
      }
      .fp3d-wv-drawing {
        cursor: crosshair;
      }
      .fp3d-wv-drawing .fp3d-wv-item {
        pointer-events: none;
      }
      .fp3d-wv-svg {
        width: 100%;
        height: min(62vh, 560px);
        touch-action: none;
        user-select: none;
        font-family: var(--fp3d-font);
      }
      .fp3d-wv-wall {
        fill: rgba(120, 170, 255, 0.06);
        stroke: var(--fp3d-soft);
        stroke-width: 0.015;
      }
      .fp3d-wv-grid {
        stroke: var(--fp3d-line);
        stroke-width: 0.006;
      }
      .fp3d-wv-scale {
        fill: var(--fp3d-muted);
        font-size: 0.09px;
        text-anchor: end;
      }
      .fp3d-wv-floor {
        stroke: var(--fp3d-accent);
        stroke-width: 0.02;
      }
      .fp3d-wv-hole {
        fill: var(--fp3d-bg);
        stroke: var(--fp3d-muted);
        stroke-width: 0.01;
        stroke-dasharray: 0.04 0.03;
      }
      .fp3d-wv-window {
        fill: rgba(55, 224, 255, 0.12);
      }
      .fp3d-wv-item {
        cursor: grab;
      }
      .fp3d-wv-item rect {
        fill: rgba(91, 124, 255, 0.28);
        stroke: var(--fp3d-soft);
        stroke-width: 0.012;
      }
      .fp3d-wv-item text {
        fill: var(--fp3d-text);
        text-anchor: middle;
        pointer-events: none;
      }
      .fp3d-wv-open {
        width: 100%;
        justify-content: center;
        margin: 2px 0 10px;
      }
      .fp3d-wv-turn {
        display: inline-flex;
        align-items: end;
        gap: 6px;
      }
      .fp3d-wv-turn .fp3d-field {
        width: 76px;
      }
      .fp3d-wv-lift {
        position: absolute;
        left: 0;
        top: 0;
        z-index: 2;
        margin: -46px 0 0 -22px;
        display: grid;
        justify-items: center;
        gap: 2px;
        cursor: ns-resize;
        touch-action: none;
        user-select: none;
      }
      .fp3d-wv-lift[hidden] {
        display: none;
      }
      .fp3d-wv-lift span {
        width: 44px;
        height: 44px;
        border-radius: 50%;
        display: grid;
        place-items: center;
        background: var(--fp3d-accent);
        color: var(--fp3d-accent-text);
        font-size: 24px;
        font-weight: 800;
        box-shadow: 0 0 18px rgba(55, 224, 255, 0.55);
      }
      .fp3d-wv-lift b {
        font-size: 12px;
        color: var(--fp3d-warm);
        background: rgba(7, 11, 20, 0.85);
        padding: 1px 6px;
        border-radius: 8px;
      }
      .fp3d-wv-3d {
        display: block;
        width: 100%;
        height: min(62vh, 560px);
        border-radius: 12px;
        overflow: hidden;
      }
      .fp3d-wv-pic rect {
        fill: transparent;
        stroke: transparent;
      }
      .fp3d-wv-pic:hover rect {
        stroke: var(--fp3d-soft);
      }
      .fp3d-wv-body {
        display: flex;
        gap: 8px;
        min-height: 0;
      }
      .fp3d-wv-kit {
        flex: none;
        width: 236px;
        display: flex;
        flex-direction: column;
        gap: 6px;
        overflow-y: auto;
        max-height: min(62vh, 560px);
      }
      .fp3d-wv-kit h4 {
        margin: 4px 0 0;
        font-size: 11px;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--fp3d-muted);
      }
      .fp3d-wv-kit .fp3d-btn {
        justify-content: flex-start;
        text-align: left;
      }
      .fp3d-wv-cats {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 4px;
      }
      .fp3d-wv-cat {
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 6px 8px;
        border-radius: 10px;
        border: 1px solid var(--fp3d-line, rgba(91, 124, 255, 0.25));
        background: rgba(255, 255, 255, 0.03);
        color: var(--fp3d-text, #d6ecff);
        font: inherit;
        font-size: 12px;
        text-align: left;
        cursor: pointer;
        line-height: 1.15;
      }
      .fp3d-wv-cat span {
        font-size: 15px;
        width: 18px;
        text-align: center;
        flex: none;
      }
      .fp3d-wv-cat.fp3d-on {
        border-color: var(--fp3d-accent);
        background: rgba(55, 224, 255, 0.14);
        color: #fff;
      }
      .fp3d-wv-tiles {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 6px;
      }
      .fp3d-wv-tile {
        display: grid;
        grid-template-rows: auto auto auto;
        justify-items: center;
        gap: 2px;
        padding: 6px 4px;
        border-radius: 12px;
        border: 1px solid var(--fp3d-line, rgba(91, 124, 255, 0.25));
        background: rgba(255, 255, 255, 0.03);
        color: var(--fp3d-text, #d6ecff);
        font: inherit;
        cursor: pointer;
        text-align: center;
      }
      .fp3d-wv-tile:hover {
        border-color: var(--fp3d-accent);
        background: rgba(55, 224, 255, 0.08);
      }
      .fp3d-wv-tile-pic {
        width: 72px;
        height: 60px;
        display: grid;
        place-items: center;
      }
      .fp3d-wv-tile-pic img {
        max-width: 72px;
        max-height: 60px;
      }
      .fp3d-wv-tile-pic i {
        width: 36px;
        height: 28px;
        border-radius: 6px;
        border: 1px dashed var(--fp3d-muted);
        opacity: 0.4;
      }
      .fp3d-wv-tile-name {
        font-size: 11.5px;
        font-weight: 600;
        line-height: 1.15;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
      .fp3d-wv-tile small {
        font-size: 10.5px;
        color: var(--fp3d-muted);
      }
      .fp3d-wv-tile small.fp3d-wv-fit {
        color: var(--fp3d-accent);
      }
      .fp3d-wv-kit .fp3d-search {
        width: 100%;
        box-sizing: border-box;
      }
      .fp3d-wv-kit .fp3d-wv-pick {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 6px;
        height: auto;
        min-height: 32px;
        line-height: 1.2;
        font-size: 12.5px;
      }
      .fp3d-wv-pick small {
        color: var(--fp3d-muted);
        white-space: nowrap;
      }
      .fp3d-wv-gapnote {
        color: var(--fp3d-accent);
      }
      .fp3d-wv-setframe rect {
        fill: none;
        stroke: var(--fp3d-accent);
        stroke-width: 0.012;
        stroke-dasharray: 0.05 0.03;
        pointer-events: none;
      }
      .fp3d-wv-setblock rect {
        stroke: #ffb547;
      }
      .fp3d-wv-setframe text {
        fill: var(--fp3d-accent);
        pointer-events: none;
      }
      .fp3d-wv-setblock text {
        fill: #ffb547;
      }
      .fp3d-wv-gap rect {
        fill: rgba(55, 224, 255, 0.1);
        stroke: var(--fp3d-accent);
        stroke-width: 0.01;
        stroke-dasharray: 0.04 0.03;
        pointer-events: none;
      }
      .fp3d-wv-gap text {
        fill: var(--fp3d-accent);
        text-anchor: middle;
        pointer-events: none;
      }
      .fp3d-wv-handle {
        fill: var(--fp3d-accent);
        stroke: #06101c;
        stroke-width: 0.006;
        cursor: ew-resize;
      }
      .fp3d-wv-handle.fp3d-wv-ns {
        cursor: ns-resize;
      }
      .fp3d-wv-size {
        fill: var(--fp3d-accent);
        text-anchor: middle;
        font-weight: 600;
        pointer-events: none;
      }
      .fp3d-wv-fixnote {
        color: #ffb547;
        font-size: 12.5px;
      }
      .fp3d-pool-depth {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        font-size: 12px;
        color: var(--fp3d-muted);
      }
      .fp3d-pool-depth input {
        width: 58px;
        padding: 3px 5px;
      }
      .fp3d-wv-marquee {
        fill: rgba(55, 224, 255, 0.08);
        stroke: var(--fp3d-accent);
        stroke-width: 0.008;
        stroke-dasharray: 0.03 0.02;
        pointer-events: none;
      }
      @media (max-width: 700px) {
        .fp3d-wv-body {
          flex-direction: column;
        }
        .fp3d-wv-kit {
          width: auto;
          flex-direction: row;
          flex-wrap: wrap;
          max-height: none;
        }
      }
      .fp3d-wv-stage {
        flex: 1;
        min-width: 0;
        position: relative;
        min-height: 0;
        padding: 0 60px;
      }
      /* a group with a menu lets it hang out below (the others scroll sideways on a narrow screen) */
      .fp3d-seg.fp3d-seg-menu {
        overflow: visible;
        /* too narrow for a group: its buttons wrap (they never reach over the sidebar) */
        flex-wrap: wrap;
        max-width: 100%;
      }
      .fp3d-seg > button.fp3d-undo {
        font-size: 20px;
        line-height: 1;
        padding-inline: 12px;
      }
      .fp3d-menu-wrap {
        position: relative;
        display: inline-flex;
      }
      .fp3d-voice-list {
        margin: 0 0 8px;
        padding-left: 18px;
        font-size: 13px;
        color: var(--fp3d-muted);
        columns: 2;
        column-gap: 18px;
      }
      .fp3d-voice-list li {
        break-inside: avoid;
        margin: 2px 0;
      }
      .fp3d-seg-settings {
        margin-left: auto;
      }
      .fp3d-menu-right {
        right: 0;
        left: auto;
      }
      .fp3d-narrow .fp3d-settings-word {
        display: none;
      }
      .fp3d-dialog-veil {
        position: fixed;
        inset: 0;
        z-index: 30;
        display: grid;
        place-items: center;
        padding: 16px;
        background: rgba(2, 6, 14, 0.55);
      }
      .fp3d-dialog {
        width: min(640px, 100%);
        max-height: calc(100% - 16px);
        overflow: auto;
        padding: 14px 18px 18px;
        border-radius: 18px;
        border: 1px solid var(--fp3d-accent, #22d3ee);
        background: var(--fp3d-panel, #0d1628);
        box-shadow: 0 0 40px rgba(34, 211, 238, 0.2);
        outline: none;
      }
      .fp3d-dialog-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        margin-bottom: 6px;
      }
      .fp3d-dialog-head h3 {
        margin: 0;
      }
      .fp3d-dialog details.fp3d-section > summary {
        display: none;
      }
      .fp3d-dialog details.fp3d-section {
        border: 0;
        padding: 0;
        margin: 0;
      }
      .fp3d-narrow .fp3d-dialog-veil {
        padding: 0;
      }
      /* card templates: the preview next to the form */
      .fp3d-shift-axis {
        display: inline-grid;
        gap: 2px;
        font-size: 11px;
        color: var(--fp3d-soft);
      }
      .fp3d-dialog.fp3d-dialog-wide {
        width: min(1560px, 100%);
      }
      .fp3d-narrow .fp3d-dialog {
        width: 100%;
        max-height: 100%;
        border-radius: 0;
      }
      /* ⚙ Settings: one dialog for all topics – they stand in groups on the left, the chosen one on the right. It keeps
         its size from topic to topic, so nothing jumps */
      .fp3d-dialog.fp3d-set {
        display: grid;
        box-sizing: border-box;
        grid-template-rows: auto minmax(0, 1fr);
        width: min(1020px, 100%);
        height: min(840px, 100% - 16px);
        overflow: hidden;
        padding: 14px 18px 0;
      }
      .fp3d-dialog.fp3d-set.fp3d-set-slim {
        width: min(1800px, 100%);
        height: min(1000px, 100% - 16px);
      }
      .fp3d-set-fold {
        margin-right: auto;
      }
      .fp3d-set-folded .fp3d-set-layout {
        grid-template-columns: minmax(0, 1fr);
      }
      .fp3d-set-folded .fp3d-set-nav {
        display: none;
      }
      .fp3d-set-head {
        margin-bottom: 12px;
        padding-bottom: 10px;
        border-bottom: 1px solid var(--fp3d-line);
      }
      .fp3d-set-layout {
        display: grid;
        grid-template-columns: 200px minmax(0, 1fr);
        gap: 20px;
        min-height: 0;
      }
      .fp3d-set-nav {
        display: grid;
        align-content: start;
        gap: 10px;
        padding: 0 12px 12px 0;
        overflow: auto;
        border-right: 1px solid var(--fp3d-line);
      }
      .fp3d-set-group {
        display: grid;
        gap: 2px;
      }
      .fp3d-set-group h4 {
        margin: 0 0 4px;
        padding: 0 10px;
        font-size: 12px;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: var(--fp3d-soft);
      }
      .fp3d-set-item {
        padding: 6px 10px;
        border: 1px solid transparent;
        border-radius: 8px;
        background: none;
        color: var(--fp3d-text);
        font: inherit;
        font-size: 14px;
        text-align: left;
        cursor: pointer;
      }
      .fp3d-set-item:hover {
        background: rgba(55, 224, 255, 0.08);
      }
      .fp3d-set-item[aria-current="true"] {
        background: rgba(55, 224, 255, 0.14);
        border-color: var(--fp3d-accent);
        font-weight: 600;
      }
      .fp3d-set-main {
        min-width: 0;
        overflow: auto;
        padding: 0 6px 20px 0;
      }
      h3.fp3d-set-title {
        margin: 0 0 12px;
        font-size: 18px;
        letter-spacing: 0;
        text-transform: none;
        color: var(--fp3d-text);
      }
      .fp3d-set-pick {
        display: none;
        padding: 10px 12px;
        border-radius: 10px;
        border: 1px solid var(--fp3d-line);
        background: #0a1324;
        color: var(--fp3d-text);
        font: inherit;
      }
      /* card templates bring a list of their own: in a window too narrow for both, the topics become the choice on top */
      @media (max-width: 1350px) {
        .fp3d-set-slim .fp3d-set-layout {
          grid-template-columns: 1fr;
          grid-template-rows: auto minmax(0, 1fr);
          gap: 12px;
        }
        .fp3d-set-slim .fp3d-set-nav {
          display: none;
        }
        .fp3d-set-slim .fp3d-set-pick {
          display: block;
        }
        .fp3d-set-fold {
          display: none;
        }
      }
      @media (max-width: 800px) {
        .fp3d-set-layout {
          grid-template-columns: 1fr;
          grid-template-rows: auto minmax(0, 1fr);
          gap: 12px;
        }
        .fp3d-set-nav {
          display: none;
        }
        .fp3d-set-pick {
          display: block;
        }
        .fp3d-dialog.fp3d-set {
          height: 100%;
          padding: 10px 12px 0;
        }
      }
      .fp3d-menu-veil {
        position: fixed;
        inset: 0;
        z-index: 29;
      }
      .fp3d-menu {
        position: absolute;
        top: calc(100% + 6px);
        left: 0;
        z-index: 30;
        min-width: 230px;
        max-height: 70vh;
        overflow-y: auto;
        display: flex;
        flex-direction: column;
        gap: 2px;
        padding: 6px;
        border-radius: 14px;
        background: var(--fp3d-chrome-solid, #0d1628);
        box-shadow: var(--fp3d-shadow);
        border: 1px solid var(--fp3d-line, rgba(120, 190, 255, 0.22));
      }
      .fp3d-menu-right {
        left: auto;
        right: 0;
      }
      .fp3d-seg .fp3d-menu .fp3d-menu-item {
        display: flex;
        align-items: center;
        gap: 8px;
        width: 100%;
        text-align: left;
        font-size: 14px;
        font-weight: 600;
        padding: 9px 12px;
        border-radius: 10px;
        color: var(--fp3d-text);
        background: none;
      }
      .fp3d-seg .fp3d-menu .fp3d-menu-item:hover {
        background: rgba(120, 190, 255, 0.12);
      }
      .fp3d-seg .fp3d-menu .fp3d-menu-on {
        color: var(--fp3d-accent);
        font-weight: 700;
      }
      .fp3d-menu-icon {
        width: 22px;
        text-align: center;
      }
      .fp3d-menu-more {
        margin-left: auto;
        color: var(--fp3d-muted);
      }
      .fp3d-caret {
        font-size: 0.8em;
        opacity: 0.7;
      }
      .fp3d-menu-label {
        color: var(--fp3d-muted);
        font-weight: 500;
      }
      .fp3d-menu-sep {
        height: 1px;
        margin: 4px 6px;
        background: var(--fp3d-line, rgba(120, 190, 255, 0.22));
      }
      .fp3d-menu-sub {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        padding: 2px 8px 8px 16px;
      }
      .fp3d-seg .fp3d-menu-sub .fp3d-chip {
        min-height: 30px;
        padding: 5px 11px;
        font-size: 0.92em;
      }
      .fp3d-seg .fp3d-menu-sub .fp3d-menu-on {
        background: var(--fp3d-accent);
        color: var(--fp3d-accent-text);
      }
      .fp3d-news-veil {
        position: fixed;
        inset: 0;
        z-index: 40;
        display: grid;
        place-items: center;
        padding: 16px;
        background: rgba(2, 6, 14, 0.55);
      }
      .fp3d-news {
        max-width: 420px;
        padding: 22px 22px 18px;
        border-radius: 18px;
        border: 1px solid var(--fp3d-accent, #22d3ee);
        background: var(--fp3d-panel, #0d1628);
        box-shadow: 0 0 40px rgba(34, 211, 238, 0.25);
        text-align: center;
      }
      .fp3d-news-pic {
        font-size: 34px;
        letter-spacing: 6px;
      }
      .fp3d-news h3 {
        margin: 10px 0 6px;
      }
      .fp3d-news p {
        margin: 0 0 14px;
        color: var(--fp3d-muted, #a9b8d4);
      }
      .fp3d-news-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        justify-content: center;
      }
      .fp3d-wv-zoom {
        position: absolute;
        right: 64px;
        bottom: 6px;
        z-index: 1;
        display: flex;
        gap: 4px;
      }
      .fp3d-wv-zoom .fp3d-btn {
        min-width: 34px;
        padding: 4px 8px;
      }
      .fp3d-wv-side {
        position: absolute;
        top: 50%;
        transform: translateY(-50%);
        z-index: 1;
        display: grid;
        justify-items: center;
        gap: 2px;
        width: 54px;
        padding: 10px 0;
        border-radius: 14px;
        border: 1px solid var(--fp3d-line);
        background: rgba(14, 21, 38, 0.82);
        color: var(--fp3d-accent);
        font-size: 30px;
        line-height: 1;
        cursor: pointer;
      }
      .fp3d-wv-side small {
        font-size: 10px;
        color: var(--fp3d-muted);
      }
      .fp3d-wv-side:hover {
        border-color: var(--fp3d-accent);
      }
      .fp3d-wv-left {
        left: 0;
      }
      .fp3d-wv-right {
        right: 0;
      }
      .fp3d-wv-sel rect {
        fill: rgba(55, 224, 255, 0.3);
        stroke: var(--fp3d-accent);
        stroke-width: 0.02;
      }
      .fp3d-wv-pic.fp3d-wv-sel rect {
        fill: rgba(55, 224, 255, 0.08);
        stroke: var(--fp3d-accent);
      }
      .fp3d-wv-dims line {
        stroke: var(--fp3d-warm);
        stroke-width: 0.012;
        stroke-dasharray: 0.03 0.02;
      }
      .fp3d-wv-dims text {
        fill: var(--fp3d-warm);
        font-size: 0.11px;
        font-weight: 700;
        text-anchor: middle;
        paint-order: stroke;
        stroke: var(--fp3d-chrome-solid);
        stroke-width: 0.035px;
      }
      .fp3d-wv-item text,
      .fp3d-wv-hole-label {
        paint-order: stroke;
        stroke: var(--fp3d-chrome-solid);
        stroke-width: 0.025px;
      }
      .fp3d-wv-hole-label {
        fill: var(--fp3d-muted);
        text-anchor: middle;
        pointer-events: none;
      }
      .fp3d-wv-dims text.fp3d-wv-up {
        text-anchor: start;
      }
      .fp3d-edge-box {
        margin: 12px 0;
        padding: 10px 12px;
        border: 1px solid color-mix(in srgb, var(--fp3d-accent) 45%, transparent);
        border-radius: 12px;
        background: color-mix(in srgb, var(--fp3d-accent) 6%, transparent);
      }
      .fp3d-edge-box h4 {
        margin: 0 0 4px;
        color: var(--fp3d-accent);
        font-size: 13px;
        letter-spacing: 0.06em;
        text-transform: uppercase;
      }
      /* a wall row: name and length, the height, then the buttons (full height, no wall, cut) in one line;
         a split point gets a line of its own below */
      .fp3d-edge-height {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        align-items: end;
        padding: 4px 6px;
        margin: 0 -6px;
        border-radius: 8px;
      }
      .fp3d-edge-height > span:first-child {
        flex: 1 1 84px;
        min-width: 84px;
      }
      .fp3d-edge-height > .fp3d-field {
        flex: 1 1 90px;
        min-width: 0;
      }
      .fp3d-edge-height > .fp3d-muted {
        flex: 1 1 90px;
        align-self: center;
      }
      .fp3d-edge-height > .fp3d-btn {
        flex: 0 0 auto;
        white-space: nowrap;
        padding-left: 10px;
        padding-right: 10px;
      }
      .fp3d-edge-height > .fp3d-split-row {
        flex: 1 1 100%;
        display: flex;
        gap: 6px;
        align-items: end;
      }
      .fp3d-edge-height > .fp3d-split-row > .fp3d-field {
        flex: 1;
      }
      .fp3d-edge-on {
        background: color-mix(in srgb, var(--fp3d-accent) 14%, transparent);
      }
      .fp3d-edge-low b {
        color: var(--fp3d-accent);
      }
      .fp3d-wall-low {
        opacity: 0.55;
      }
      .fp3d-dev-source {
        display: flex;
        margin: 8px 0;
      }
      .fp3d-dev-source button {
        flex: 1 1 0;
        min-width: 0;
        padding: 6px 4px;
        font-size: 12px;
        line-height: 1.2;
        white-space: normal;
        text-align: center;
        border-radius: 10px;
      }
      .fp3d-place-all {
        margin: 10px 0 0;
      }
      .fp3d-roof-sec polygon {
        fill: color-mix(in srgb, #ffb547 10%, transparent);
        stroke: #ffb547;
        stroke-width: 2;
        stroke-dasharray: 8 6;
        cursor: move;
      }
      .fp3d-roof-sel polygon {
        fill: color-mix(in srgb, var(--fp3d-accent) 14%, transparent);
        stroke: var(--fp3d-accent);
        stroke-dasharray: none;
      }
      /* solar modules: dark blue panes with a light frame, so they do not look like a selected room */
      .fp3d-roofwin polygon {
        fill: color-mix(in srgb, #2b6b8f 70%, transparent);
        stroke: #e3e9f5;
        stroke-width: 2;
        cursor: move;
      }
      .fp3d-roofwin-sel polygon {
        stroke: #ffd75a;
      }
      .fp3d-tool-energy .fp3d-roof-layer {
        opacity: 0.45;
      }
      .fp3d-tool-energy .fp3d-energy-item {
        pointer-events: auto;
      }
      /* the cables in the energy tool: faint automatic ways, solid laid ones */
      .fp3d-cable line {
        stroke: #ffd75a;
        stroke-width: 2;
        stroke-dasharray: 5 4;
        opacity: 0.8;
        pointer-events: none;
      }
      .fp3d-cable-bat line {
        stroke: #5dffb0;
      }
      .fp3d-cable-grid line {
        stroke: #4ff6ff;
      }
      .fp3d-cable-hit line {
        stroke-width: 12;
        opacity: 0;
        pointer-events: stroke;
        cursor: pointer;
      }
      .fp3d-cable-laid line {
        stroke-dasharray: none;
        opacity: 0.9;
      }
      .fp3d-cable-sel line {
        stroke-width: 2.5;
        opacity: 1;
        filter: drop-shadow(0 0 4px currentColor);
      }
      .fp3d-cable-sel .fp3d-cable-piece {
        stroke-width: 14;
        opacity: 0;
        pointer-events: stroke;
        cursor: copy;
      }
      .fp3d-cable .fp3d-vertex circle {
        pointer-events: auto;
      }
      .fp3d-energy-marker {
        cursor: move;
      }
      .fp3d-checklist .fp3d-chk {
        display: flex;
        align-items: center;
        gap: 8px;
        width: 100%;
        margin: 2px 0;
        padding: 6px 8px;
        border: 0;
        border-radius: 8px;
        background: transparent;
        color: inherit;
        font: inherit;
        text-align: left;
        text-decoration: none;
        cursor: pointer;
      }
      .fp3d-checklist .fp3d-chk:hover {
        background: rgba(127, 127, 127, 0.12);
      }
      .fp3d-checklist .fp3d-chk span {
        width: 18px;
        text-align: center;
        font-weight: 700;
      }
      .fp3d-chk-ok span {
        color: #59ff8c;
      }
      .fp3d-chk-todo span {
        color: #ffc633;
      }
      .fp3d-chk-opt {
        opacity: 0.75;
      }
      .fp3d-teaser-on {
        border-color: rgba(89, 255, 140, 0.5);
      }
      .fp3d-teaser {
        margin-top: 12px;
        padding: 12px;
        border-radius: 14px;
        border: 1px solid color-mix(in srgb, #ffd75a 45%, transparent);
        background: linear-gradient(160deg, color-mix(in srgb, #ffd75a 10%, transparent), transparent 60%);
      }
      .fp3d-teaser-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 8px;
        margin-bottom: 8px;
      }
      .fp3d-teaser-soon {
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: #0b1426;
        background: #ffd75a;
        border-radius: 999px;
        padding: 2px 8px;
        white-space: nowrap;
      }
      .fp3d-teaser img {
        display: block;
        width: 100%;
        border-radius: 10px;
        border: 1px solid color-mix(in srgb, var(--fp3d-accent) 40%, transparent);
      }
      .fp3d-teaser ul {
        margin: 8px 0 4px;
        padding-left: 18px;
        font-size: 13px;
      }
      /* the roof and energy tools say what can be moved there (everything else is locked) */
      .fp3d-phone-hint {
        display: none;
      }
      @media (max-width: 600px) {
        .fp3d-phone-hint {
          position: absolute;
          top: 8px;
          left: 8px;
          /* the plan may be wider than the phone: stay on the screen */
          width: calc(min(100%, 100vw) - 16px);
          box-sizing: border-box;
          z-index: 3;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 6px 6px 6px 12px;
          border-radius: 12px;
          background: var(--fp3d-chrome-solid);
          border: 1px solid var(--fp3d-accent);
          font-size: 13px;
        }
      }
      .fp3d-diag-invite {
        position: absolute;
        bottom: 12px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 3;
        width: min(560px, calc(100% - 24px));
        box-sizing: border-box;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px 12px;
        padding: 10px 12px;
        border-radius: 14px;
        background: var(--fp3d-chrome-solid);
        border: 1px solid var(--fp3d-accent);
        font-size: 13px;
        line-height: 1.4;
      }
      .fp3d-diag-invite > span:first-child {
        flex: 1 1 260px;
      }
      .fp3d-diag-invite-buttons {
        display: flex;
        gap: 6px;
      }
      .fp3d-tool-note {
        position: absolute;
        top: 8px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 2;
        max-width: calc(100% - 24px);
        padding: 5px 12px;
        border-radius: 999px;
        background: color-mix(in srgb, #0b1426 85%, transparent);
        border: 1px solid color-mix(in srgb, #ffd75a 60%, transparent);
        color: #ffe7a3;
        font-size: 12px;
        text-align: center;
        pointer-events: none;
      }
      .fp3d-energy-marker circle {
        fill: color-mix(in srgb, #0b1426 80%, transparent);
        stroke: #ffd75a;
        stroke-width: 2;
      }
      .fp3d-holo-pt circle {
        stroke: #c9a4ff;
        cursor: grab;
      }
      .fp3d-holo-pt .fp3d-energy-name {
        fill: #c9a4ff;
      }
      .fp3d-energy-marker-sel circle {
        stroke: var(--fp3d-accent);
        stroke-width: 3;
        fill: color-mix(in srgb, var(--fp3d-accent) 25%, #0b1426);
      }
      .fp3d-energy-marker text {
        text-anchor: middle;
        pointer-events: none;
      }
      .fp3d-energy-icon {
        font-size: 17px;
      }
      .fp3d-energy-name {
        font-size: 11px;
        font-weight: 700;
        fill: #ffd75a;
        paint-order: stroke;
        stroke: rgba(0, 0, 0, 0.65);
        stroke-width: 3px;
      }
      .fp3d-solar polygon {
        fill: color-mix(in srgb, #1b3a8f 75%, transparent);
        stroke: #9fb8ff;
        stroke-width: 1.5;
        cursor: move;
      }
      .fp3d-solar-sel polygon {
        fill: color-mix(in srgb, #1b3a8f 80%, transparent);
        stroke: #ffd75a;
        stroke-width: 2;
      }
      .fp3d-solar polygon.fp3d-solar-off {
        fill: transparent;
        stroke-dasharray: 4 4;
        stroke-width: 1.5;
      }
      .fp3d-solar-pick polygon {
        cursor: pointer;
      }
      .fp3d-roof-ridge line {
        stroke: #ffb547;
        stroke-width: 2.5;
        pointer-events: none;
      }
      .fp3d-roof-sel .fp3d-roof-ridge line {
        stroke: var(--fp3d-accent);
      }
      .fp3d-roof-sec text {
        fill: #ffd28a;
        font-size: 12px;
        font-weight: 700;
        text-anchor: middle;
        paint-order: stroke;
        stroke: rgba(0, 0, 0, 0.6);
        stroke-width: 3px;
        pointer-events: none;
      }
      .fp3d-tool-energy .fp3d-room,
      .fp3d-tool-energy [data-furniture],
      .fp3d-tool-energy [data-device],
      .fp3d-tool-energy [data-opening],
      .fp3d-tool-energy [data-free-wall],
      .fp3d-tool-energy [data-outdoor],
      .fp3d-tool-energy .fp3d-roof-layer,
      .fp3d-tool-roof .fp3d-room,
      .fp3d-tool-roof [data-furniture],
      .fp3d-tool-roof [data-device],
      .fp3d-tool-roof [data-opening],
      .fp3d-tool-roof [data-free-wall],
      .fp3d-tool-roof [data-outdoor] {
        pointer-events: none;
      }
      .fp3d-dev-area {
        margin: 10px 0 2px;
        color: var(--fp3d-muted);
        font-size: 12px;
        letter-spacing: 0.06em;
        text-transform: uppercase;
      }
      .fp3d-h3row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      .fp3d-h3row h3 {
        margin-bottom: 0;
      }
      .fp3d-fix {
        min-height: 30px;
        padding: 4px 10px;
        font-size: 13px;
      }
      .fp3d-pipe,
      .fp3d-pipe-hit {
        fill: none;
        stroke-linecap: round;
        stroke-linejoin: round;
      }
      .fp3d-pipe {
        stroke: #37a8ff;
        stroke-width: 3;
        opacity: 0.85;
        pointer-events: none;
      }
      .fp3d-pipe-sel {
        stroke-width: 5;
        opacity: 1;
        filter: drop-shadow(0 0 4px #37a8ff);
      }
      .fp3d-pipe-draft {
        stroke-dasharray: 6 5;
      }
      .fp3d-pipe-hit {
        stroke: transparent;
        stroke-width: 16;
        cursor: pointer;
      }
      .fp3d-pipe-seg {
        stroke: transparent;
        stroke-width: 14;
        cursor: copy;
      }
      .fp3d-pipe-arrow {
        fill: #37a8ff;
        pointer-events: none;
      }
      .fp3d-pool-node {
        cursor: grab;
      }
      .fp3d-pool-node circle:not(.fp3d-hit) {
        fill: #0b1a2e;
        stroke: #37e0ff;
        stroke-width: 2;
      }
      .fp3d-pool-node.fp3d-pool-dev circle:not(.fp3d-hit) {
        stroke: #5b7cff;
      }
      .fp3d-pool-node.fp3d-pool-closed circle:not(.fp3d-hit) {
        stroke: #ff4d40;
      }
      .fp3d-pool-node text {
        fill: #e6f6ff;
        font-size: 10px;
        font-weight: 700;
        text-anchor: middle;
        dominant-baseline: central;
        pointer-events: none;
      }
      .fp3d-conn {
        grid-template-columns: 1fr;
      }
      .fp3d-conn select {
        width: 100%;
      }
      .fp3d-pool-row {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
        margin: 4px 0;
        font-size: 13px;
      }
      .fp3d-pool-row > span,
      .fp3d-pool-row > .fp3d-link {
        flex: 1;
        text-align: left;
      }
      .fp3d-pool-row-sel {
        background: rgba(55, 224, 255, 0.1);
        border-radius: 8px;
        box-shadow: inset 3px 0 0 var(--fp3d-accent);
        padding-left: 6px;
      }
      .fp3d-outdoor-type {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 13px;
        color: var(--fp3d-muted);
      }
      .fp3d-outdoor-type select {
        min-height: 34px;
        padding: 0 12px;
        border-radius: 999px;
        border: 1px solid var(--fp3d-line, rgba(160, 200, 255, 0.25));
        background: var(--fp3d-chrome);
        color: var(--fp3d-text);
        font: inherit;
        font-weight: 600;
      }
      .fp3d-fix[aria-pressed="true"] {
        border-color: var(--fp3d-accent);
        color: var(--fp3d-accent);
      }
      .fp3d-lock {
        font-size: 13px;
        text-anchor: middle;
        pointer-events: none;
      }
      .fp3d-hint-fixed {
        color: var(--fp3d-accent);
      }
      .fp3d-ctx {
        position: absolute;
        z-index: 5;
        display: flex;
        flex-direction: column;
        min-width: 170px;
        padding: 4px;
        border: 1px solid var(--fp3d-line);
        border-radius: 10px;
        background: var(--fp3d-panel, #111a2e);
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
      }
      .fp3d-ctx button {
        padding: 8px 12px;
        border: none;
        border-radius: 7px;
        background: none;
        color: inherit;
        font: inherit;
        text-align: left;
        cursor: pointer;
      }
      .fp3d-ctx button:hover:not(:disabled) {
        background: color-mix(in srgb, var(--fp3d-accent) 16%, transparent);
      }
      .fp3d-ctx button:disabled {
        opacity: 0.45;
        cursor: default;
      }
      .fp3d-ctx-danger {
        color: var(--fp3d-danger, #ff6b7a) !important;
      }
      .fp3d-edge-hi {
        stroke: var(--fp3d-accent);
        stroke-width: 6;
        stroke-linecap: round;
        filter: drop-shadow(0 0 6px var(--fp3d-accent));
      }
      .fp3d-room-id code {
        user-select: all;
        cursor: copy;
      }
      .fp3d-open .fp3d-open-hit {
        stroke: transparent;
        stroke-width: 26;
      }
      .fp3d-free-wall .fp3d-hit {
        stroke: transparent;
        stroke-width: 18;
      }
      .fp3d-free-wall-line {
        stroke: transparent;
        stroke-width: 1;
      }
      .fp3d-free-wall-sel .fp3d-free-wall-line {
        stroke: var(--fp3d-accent);
        stroke-width: 2;
        stroke-dasharray: 6 4;
      }
      .fp3d-draft-wall {
        stroke-width: 4;
      }
      .fp3d-open-passage {
        stroke-dasharray: 4 4;
      }
      .fp3d-out-sel polygon {
        stroke: var(--fp3d-accent);
        stroke-width: 2;
        stroke-dasharray: none;
      }
      .fp3d-osm {
        pointer-events: none;
      }
      .fp3d-osm-b {
        fill: rgba(91, 124, 255, 0.08);
        stroke: rgba(91, 124, 255, 0.45);
        stroke-width: 1;
      }
      .fp3d-osm-own {
        fill: none;
        stroke: #ffd166;
        stroke-width: 2;
        stroke-dasharray: 6 4;
      }
      .fp3d-osm-w {
        fill: none;
        stroke: rgba(150, 160, 190, 0.16);
        stroke-linecap: round;
        stroke-linejoin: round;
      }
      .fp3d-osm-w.fp3d-osm-water,
      .fp3d-osm-a.fp3d-osm-water {
        stroke: rgba(55, 160, 255, 0.25);
        fill: rgba(55, 160, 255, 0.12);
      }
      .fp3d-osm-w.fp3d-osm-water {
        fill: none;
      }
      .fp3d-osm-a {
        fill: rgba(61, 224, 160, 0.06);
        stroke: none;
      }
      .fp3d-surr-pad {
        flex-wrap: wrap;
      }
      .fp3d-osm-pick {
        display: block;
        width: 100%;
        max-width: 360px;
        aspect-ratio: 1;
        border-radius: 8px;
        background: #0a0e1c;
      }
      .fp3d-osm-pick polygon {
        vector-effect: non-scaling-stroke;
        cursor: pointer;
      }
      .fp3d-osm-pick .fp3d-osm-b {
        stroke: #5b7cff;
      }
      .fp3d-osm-room {
        fill: rgba(55, 224, 255, 0.25);
        stroke: #37e0ff;
        pointer-events: none;
      }
      .fp3d-gate {
        stroke: #ffd166;
        stroke-width: 5;
        stroke-linecap: round;
        pointer-events: none;
      }
      .fp3d-gate-box {
        border: 1px solid var(--fp3d-border, rgba(127, 127, 127, 0.3));
        border-radius: 8px;
        margin: 6px 0;
        padding: 4px 8px 8px;
      }
      .fp3d-out text {
        fill: var(--fp3d-muted);
        font-size: 11px;
        text-anchor: middle;
        pointer-events: none;
      }
      .fp3d-furn-lit .fp3d-furn-body {
        fill: rgba(255, 181, 71, 0.35);
        stroke: var(--fp3d-warm);
      }
      .fp3d-rotate {
        cursor: grab;
      }
      .fp3d-preview {
        position: fixed;
        z-index: 20;
        width: 180px;
        padding: 8px 8px 10px;
        border-radius: 16px;
        background: radial-gradient(circle at 50% 40%, #1d2c4d, #0b1222 75%);
        box-shadow: var(--fp3d-shadow), 0 0 0 1px var(--fp3d-line);
        text-align: center;
        pointer-events: none;
        animation: fp3d-pop 120ms ease-out;
      }
      @keyframes fp3d-pop {
        from {
          opacity: 0;
          transform: translateX(8px);
        }
      }
      .fp3d-preview img,
      .fp3d-preview-wait {
        display: block;
        width: 164px;
        height: 164px;
      }
      .fp3d-preview-wait {
        margin: 0 auto;
        border-radius: 12px;
        background: rgba(127, 127, 127, 0.1);
      }
      .fp3d-preview b {
        display: block;
        margin-top: 2px;
        font-size: 13px;
        color: #e8eeff;
      }
      .fp3d-lib-badge {
        margin-left: 4px;
        color: #37e0ff;
        vertical-align: -2px;
      }
      .fp3d-ext-teaser {
        display: grid;
        gap: 6px;
        margin: 12px 0;
        padding: 12px;
        border: 1px solid var(--fp3d-accent);
        border-radius: 12px;
        background: linear-gradient(135deg, rgba(55, 224, 255, 0.08), rgba(91, 124, 255, 0.08));
      }
      .fp3d-pin {
        border: 0;
        background: none;
        padding: 2px 6px;
        font-size: 17px;
        line-height: 1;
        color: var(--fp3d-muted);
        cursor: pointer;
      }
      .fp3d-pin-on {
        color: var(--fp3d-warm);
      }
      .fp3d-back {
        margin-bottom: 12px;
      }
      .fp3d-presets {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-bottom: 10px;
      }
      .fp3d-resize {
        cursor: nwse-resize;
      }
      .fp3d-resize rect {
        fill: var(--fp3d-accent);
        stroke: #0b1222;
        stroke-width: 1.5;
      }
      .fp3d-code {
        display: block;
        font: 12px/1.4 ui-monospace, Menlo, Consolas, monospace;
        padding: 6px 8px;
        border-radius: 8px;
        background: rgba(127, 127, 127, 0.12);
        user-select: all;
        word-break: break-all;
      }
      .fp3d-shift {
        display: flex;
        align-items: center;
        gap: 6px;
        flex-wrap: wrap;
      }
      .fp3d-shift input {
        width: 5.5em;
      }
      .fp3d-headroom {
        stroke: rgba(255, 214, 90, 0.55);
        stroke-width: 1;
        stroke-dasharray: 6 4;
        pointer-events: none;
      }
      .fp3d-headroom-label {
        font-size: 10px;
        fill: rgba(255, 214, 90, 0.75);
        text-anchor: middle;
        pointer-events: none;
      }
      .fp3d-split-mark {
        stroke: rgba(55, 224, 255, 0.9);
        stroke-width: 2;
        pointer-events: none;
      }
      .fp3d-floor-menu {
        display: flex;
        flex-direction: column;
        gap: 6px;
        margin: 8px 0;
        padding: 10px;
        border-radius: 12px;
        background: rgba(127, 127, 127, 0.1);
        max-width: 100%;
        box-sizing: border-box;
      }
      .fp3d-icon-row {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .fp3d-icon-row input {
        flex: 1;
        min-width: 0;
      }
      .fp3d-icon-row ha-icon {
        --mdc-icon-size: 22px;
        color: var(--fp3d-accent);
      }
      .fp3d-floor-menu .fp3d-btn {
        text-align: left;
        width: 100%;
        min-width: 0;
        white-space: normal;
        overflow-wrap: anywhere;
      }
      .fp3d-rotate line {
        stroke: var(--fp3d-accent);
        stroke-dasharray: 3 3;
      }
      .fp3d-rotate circle:not(.fp3d-hit) {
        fill: #0b1222;
        stroke: var(--fp3d-accent);
        stroke-width: 2;
      }
      .fp3d-rotate path {
        fill: none;
        stroke: var(--fp3d-accent);
        stroke-width: 1.5;
        stroke-linecap: round;
      }
      .fp3d-lib-toggle {
        display: flex;
        align-items: center;
        gap: 6px;
        width: 100%;
        padding: 6px 0;
        border: 0;
        background: none;
        font: inherit;
        cursor: pointer;
        text-align: left;
      }
      .fp3d-lib-toggle:hover {
        color: var(--fp3d-text);
      }
      .fp3d-lib-caret {
        width: 12px;
        color: var(--fp3d-accent);
      }
      .fp3d-lib-count {
        margin-left: auto;
        font-weight: 500;
        letter-spacing: 0;
        text-transform: none;
        opacity: 0.7;
      }
      .fp3d-lib-head {
        margin: 10px 0 0;
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 0.05em;
        text-transform: uppercase;
        color: var(--fp3d-muted);
      }
      .fp3d-furn-front {
        stroke: var(--fp3d-accent);
        stroke-width: 2.5;
        vector-effect: non-scaling-stroke;
        opacity: 0.8;
        pointer-events: none;
      }
      .fp3d-furn text {
        fill: var(--fp3d-muted);
        font-size: 11px;
        text-anchor: middle;
        pointer-events: none;
      }
      /* "only show while …": its own box among the piece's fields */
      .fp3d-showif {
        margin: 12px 0;
        padding: 10px 12px 4px;
        border: 1px solid var(--fp3d-line);
        border-left: 3px solid var(--fp3d-accent);
        border-radius: 12px;
        background: rgba(55, 224, 255, 0.05);
      }
      .fp3d-showif-off {
        border-left-color: var(--fp3d-warm);
      }
      .fp3d-showif-head {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 14px;
      }
      .fp3d-showif-head svg {
        width: 18px;
        height: 18px;
        fill: none;
        stroke: var(--fp3d-accent);
        stroke-width: 1.8;
      }
      .fp3d-showif-head b,
      .fp3d-showif-badge {
        white-space: nowrap;
      }
      .fp3d-showif-badge {
        margin-left: auto;
        padding: 1px 8px;
        border-radius: 999px;
        font-size: 11px;
        background: rgba(55, 224, 255, 0.16);
        color: var(--fp3d-accent);
      }
      .fp3d-showif-off .fp3d-showif-badge {
        background: rgba(255, 181, 71, 0.18);
        color: var(--fp3d-warm);
      }
      .fp3d-showif .fp3d-sub {
        margin: 6px 0 8px;
      }
      /* "only show while …" and the condition is false: the piece is not in 3D right now */
      .fp3d-furn-away {
        opacity: 0.4;
      }
      .fp3d-furn-sel .fp3d-furn-body {
        fill: rgba(55, 224, 255, 0.16);
        stroke: var(--fp3d-accent);
        stroke-width: 2;
      }
      /* furniture blocks and multi selections: a dashed frame with its name, the frame being drawn */
      .fp3d-selframe rect {
        fill: none;
        stroke: var(--fp3d-accent);
        stroke-width: 1.5;
        stroke-dasharray: 6 4;
        pointer-events: none;
      }
      .fp3d-selframe-block rect {
        stroke: #ffb547;
      }
      .fp3d-selframe text {
        fill: var(--fp3d-accent);
        font-size: 11px;
        font-weight: 600;
        pointer-events: none;
      }
      .fp3d-selframe-block text {
        fill: #ffb547;
      }
      .fp3d-marquee {
        fill: rgba(55, 224, 255, 0.08);
        stroke: var(--fp3d-accent);
        stroke-width: 1;
        stroke-dasharray: 4 3;
        pointer-events: none;
      }
      .fp3d-block-parts {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin: 6px 0 10px;
      }
      .fp3d-block-note {
        display: flex;
        gap: 6px;
        align-items: center;
        flex-wrap: wrap;
      }
      .fp3d-multi-toggle {
        margin-top: 8px;
      }
      .fp3d-open {
        cursor: grab;
      }
      .fp3d-open-gap {
        fill: #0b1222;
        stroke: none;
      }
      .fp3d-open path,
      .fp3d-open line {
        fill: none;
        stroke-width: 1.6;
        stroke-linecap: round;
      }
      .fp3d-open-door path {
        stroke: var(--fp3d-warm);
        stroke-dasharray: 3 3;
      }
      .fp3d-open-front path,
      .fp3d-open-door line {
        stroke: var(--fp3d-warm);
        stroke-width: 3;
        stroke-dasharray: none;
      }
      .fp3d-open-door line.fp3d-open-pane {
        stroke: var(--fp3d-accent);
        stroke-width: 2;
      }
      .fp3d-open-garage line {
        stroke: var(--fp3d-warm);
        stroke-width: 3;
      }
      .fp3d-open-track {
        stroke: var(--fp3d-warm);
        stroke-dasharray: 4 4;
        opacity: 0.6;
      }
      .fp3d-open-window line {
        stroke: var(--fp3d-accent);
        stroke-width: 2;
      }
      .fp3d-open-sel .fp3d-open-gap {
        fill: rgba(55, 224, 255, 0.25);
      }
      .fp3d-open-sel path,
      .fp3d-open-sel line {
        stroke-width: 2.4;
      }
      .fp3d-bg-rotate {
        cursor: grab;
      }
      .fp3d-bg-ruler line {
        stroke: #ffb020;
        stroke-width: 2.5;
        stroke-dasharray: 6 4;
      }
      .fp3d-bg-ruler circle {
        fill: #ffb020;
        stroke: #1a1000;
        stroke-width: 1.5;
      }
      .fp3d-own-button {
        padding: 10px 0;
        border-top: 1px solid var(--fp3d-line);
      }
      .fp3d-own-button textarea {
        font: 12px/1.4 ui-monospace, monospace;
        width: 100%;
        box-sizing: border-box;
        padding: 6px 8px;
        color: var(--fp3d-text);
        background: rgba(255, 255, 255, 0.04);
        border: 1px solid var(--fp3d-line);
        border-radius: 8px;
      }
      .fp3d-search {
        position: sticky;
        top: 0;
        z-index: 2;
        background-color: var(--fp3d-panel, #0d1424);
        width: 100%;
        box-sizing: border-box;
        font: inherit;
        font-size: 14px;
        color: var(--fp3d-text);
        background: rgba(255, 255, 255, 0.04);
        border: 1px solid var(--fp3d-line);
        border-radius: 8px;
        padding: 7px 9px;
        margin: 2px 0 6px;
      }
      .fp3d-dev-all {
        display: block;
        padding: 2px 26px 6px;
        font-size: 12px;
      }
      .fp3d-more {
        font: inherit;
        font-size: 12px;
        color: var(--fp3d-muted);
        background: none;
        border: none;
        text-align: left;
        padding: 2px 26px 8px;
        cursor: pointer;
      }
      .fp3d-more:hover {
        color: var(--fp3d-accent);
      }
      .fp3d-dev-hidden .fp3d-dev-name {
        opacity: 0.45;
        text-decoration: line-through;
      }
      .fp3d-dev-extra {
        padding-left: 18px;
        font-size: 13px;
      }
      .fp3d-dev-title {
        display: flex;
        align-items: center;
        gap: 8px;
        margin: 0 0 8px;
        font-weight: 600;
      }
      .fp3d-notice {
        color: var(--fp3d-accent);
      }
      .fp3d-device-sel circle:not(.fp3d-hit) {
        stroke: var(--fp3d-accent);
        stroke-width: 3;
      }
      .fp3d-dev-row {
        align-items: center;
        cursor: default;
      }
      .fp3d-room-btn {
        flex: 1;
        min-width: 0;
        border-bottom: none;
        padding: 0;
      }
      .fp3d-dev-row:hover {
        color: var(--fp3d-text);
      }
      .fp3d-dev-name {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        min-width: 0;
        font: inherit;
        color: inherit;
        background: none;
        border: none;
        padding: 0;
        text-align: left;
        cursor: pointer;
      }
      .fp3d-dev-name:disabled {
        cursor: default;
      }
      .fp3d-dev-name span {
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .fp3d-dev-name svg {
        flex: none;
      }
      .fp3d-link {
        font: inherit;
        font-size: 13px;
        font-weight: 600;
        color: var(--fp3d-accent);
        background: none;
        border: none;
        padding: 4px 2px;
        cursor: pointer;
        white-space: nowrap;
      }
      .fp3d-wide-btn {
        width: 100%;
        margin-bottom: 6px;
      }
      .fp3d-device {
        cursor: grab;
      }
      .fp3d-wedge path,
      .fp3d-wedge circle:not(.fp3d-hit) {
        fill: rgba(55, 224, 255, 0.12);
        stroke: rgba(55, 224, 255, 0.45);
        stroke-width: 1;
        pointer-events: none;
      }
      .fp3d-wedge-sel path,
      .fp3d-wedge-sel > circle {
        fill: rgba(55, 224, 255, 0.2);
        stroke: var(--fp3d-accent);
      }
      .fp3d-wedge .fp3d-rotate circle {
        pointer-events: auto;
      }
      .fp3d-device circle:not(.fp3d-hit) {
        fill: #111a2e;
        stroke: var(--fp3d-soft);
        stroke-width: 1.5;
        vector-effect: non-scaling-stroke;
      }
      .fp3d-device path {
        fill: none;
        stroke: var(--fp3d-text);
        stroke-width: 2.6;
        stroke-linecap: round;
        stroke-linejoin: round;
      }
      .fp3d-device-on circle:not(.fp3d-hit) {
        fill: var(--fp3d-warm);
        stroke: var(--fp3d-warm);
      }
      .fp3d-device-on path {
        stroke: #2a1a00;
      }
      .fp3d-muted {
        color: var(--fp3d-muted);
        font-variant-numeric: tabular-nums;
      }
      .fp3d-points {
        margin: 12px 0;
      }
      .fp3d-point {
        display: grid;
        grid-template-columns: 18px 1fr 1fr auto;
        gap: 6px;
        align-items: end;
        padding: 4px 0;
      }
      .fp3d-point-sel .fp3d-muted {
        color: var(--fp3d-accent);
      }
      .fp3d-point .fp3d-btn {
        min-height: 34px;
        padding: 4px 10px;
      }
      .fp3d-thumbs {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .fp3d-thumbwrap {
        position: relative;
        display: inline-block;
      }
      .fp3d-thumbwrap .fp3d-chip {
        position: absolute;
        top: 2px;
        right: 2px;
      }
      .fp3d-thumb-empty {
        display: inline-block;
        width: 80px;
        height: 60px;
        background: rgba(255, 255, 255, 0.08);
      }
      .fp3d-thumb {
        max-width: 160px;
        max-height: 110px;
        border-radius: 8px;
        margin: 4px 0;
      }
      .fp3d-upload {
        position: relative;
        text-align: center;
        overflow: hidden;
      }
      .fp3d-upload input {
        position: absolute;
        inset: 0;
        opacity: 0;
        cursor: pointer;
      }
      .fp3d-sub {
        margin: 8px 0 0;
        font-size: 12.5px;
        color: var(--fp3d-muted);
      }
      .fp3d-note {
        margin: 0;
        font-size: 12.5px;
        color: var(--fp3d-warm);
      }
    `]};customElements.get("fp3d-editor")||customElements.define("fp3d-editor",ol);function qg(r,t,e){let n=e[0]-t[0],i=e[1]-t[1],o=n*n+i*i||1,s=Math.min(1,Math.max(0,((r[0]-t[0])*n+(r[1]-t[1])*i)/o));return Math.hypot(r[0]-t[0]-n*s,r[1]-t[1]-i*s)}function Lu(r){return r.toLowerCase().normalize("NFD").replace(new RegExp("\\p{M}","gu"),"")}var Za={language:"en"};function Bt(r){return/^(sensor|input_number|number)\./.test(r)}function tl(r){return/^(binary_sensor|input_boolean)\./.test(r)}var Yg=[["White","#f0ede8"],["Sand","#e3d6bf"],["Sage","#a9b9a0"],["Taupe","#a99c8e"],["Petrol","#3f6b72"],["Terracotta","#c27b5a"],["Smoke blue","#8fa3b8"],["Anthracite","#4a4e55"]],ys={neon:{line:"#37e0ff",dark:"#0e1629",light:"#22345a",hue:.6,lift:.05,contrast:2.5},blueprint:{line:"#cce6ff",dark:"#0a2147",light:"#336bbf",hue:0,lift:.05,contrast:4},day:{line:"#0d1c45",dark:"#b8c0cc",light:"#f2f4f7",hue:.3,lift:.28,contrast:3.6}},el={neon:["#0b1120","#070b14"],blueprint:["#1a4682","#0a264e"],day:["#f2f6fb","#cdd8e6"]};export{ol as Fp3dEditor};

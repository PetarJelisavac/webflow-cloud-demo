"use client";
import React from "react";
import * as _Builtin from "./_Builtin";
import * as _interactions from "./interactions";
import * as _utils from "./utils";
import _styles from "./Navbar.module.css";

const _interactionsData = JSON.parse(
  '{"events":{"e":{"id":"e","name":"","animationType":"custom","eventTypeId":"NAVBAR_OPEN","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-2"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"1fa6f97b-84f7-2db3-29cb-1275161e4330","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"1fa6f97b-84f7-2db3-29cb-1275161e4330","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1640005099190},"e-2":{"id":"e-2","name":"","animationType":"custom","eventTypeId":"NAVBAR_CLOSE","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-2","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-38"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"1fa6f97b-84f7-2db3-29cb-1275161e4330","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"1fa6f97b-84f7-2db3-29cb-1275161e4330","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1640005099190},"e-3":{"id":"e-3","name":"","animationType":"preset","eventTypeId":"DROPDOWN_OPEN","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-3","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-43"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"1fa6f97b-84f7-2db3-29cb-1275161e433a","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"1fa6f97b-84f7-2db3-29cb-1275161e433a","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1640004357208},"e-4":{"id":"e-4","name":"","animationType":"custom","eventTypeId":"DROPDOWN_CLOSE","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-11","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-3"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"1fa6f97b-84f7-2db3-29cb-1275161e433a","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"1fa6f97b-84f7-2db3-29cb-1275161e433a","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1640004357208},"e-5":{"id":"e-5","name":"","animationType":"custom","eventTypeId":"DROPDOWN_OPEN","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-19","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-6"}},"mediaQueries":["medium","small","tiny"],"target":{"id":"1fa6f97b-84f7-2db3-29cb-1275161e433a","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"1fa6f97b-84f7-2db3-29cb-1275161e433a","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1643038471585},"e-6":{"id":"e-6","name":"","animationType":"custom","eventTypeId":"DROPDOWN_CLOSE","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-20","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-5"}},"mediaQueries":["medium","small","tiny"],"target":{"id":"1fa6f97b-84f7-2db3-29cb-1275161e433a","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"1fa6f97b-84f7-2db3-29cb-1275161e433a","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1643038471586},"e-39":{"id":"e-39","name":"","animationType":"preset","eventTypeId":"DROPDOWN_OPEN","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-19","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-40"}},"mediaQueries":["medium","small","tiny"],"target":{"id":"68d432bac403fe894c6c9ea7|1905ae6b-a226-d7d9-1aa7-fb365819a92c","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"68d432bac403fe894c6c9ea7|1905ae6b-a226-d7d9-1aa7-fb365819a92c","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1694641252039},"e-40":{"id":"e-40","name":"","animationType":"preset","eventTypeId":"DROPDOWN_CLOSE","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-20","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-39"}},"mediaQueries":["medium","small","tiny"],"target":{"id":"68d432bac403fe894c6c9ea7|1905ae6b-a226-d7d9-1aa7-fb365819a92c","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"68d432bac403fe894c6c9ea7|1905ae6b-a226-d7d9-1aa7-fb365819a92c","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1694641252039},"e-41":{"id":"e-41","name":"","animationType":"preset","eventTypeId":"DROPDOWN_OPEN","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-3","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-42"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"68d432bac403fe894c6c9ea7|1905ae6b-a226-d7d9-1aa7-fb365819a92c","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"68d432bac403fe894c6c9ea7|1905ae6b-a226-d7d9-1aa7-fb365819a92c","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1694641252039},"e-42":{"id":"e-42","name":"","animationType":"preset","eventTypeId":"DROPDOWN_CLOSE","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-11","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-41"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"68d432bac403fe894c6c9ea7|1905ae6b-a226-d7d9-1aa7-fb365819a92c","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"68d432bac403fe894c6c9ea7|1905ae6b-a226-d7d9-1aa7-fb365819a92c","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1694641252039},"e-43":{"id":"e-43","name":"","animationType":"preset","eventTypeId":"DROPDOWN_OPEN","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-19","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-44"}},"mediaQueries":["medium","small","tiny"],"target":{"id":"68d432bac403fe894c6c9ea7|52669195-da0d-71ef-f2e0-e3eb96929372","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"68d432bac403fe894c6c9ea7|52669195-da0d-71ef-f2e0-e3eb96929372","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1694642538863},"e-44":{"id":"e-44","name":"","animationType":"preset","eventTypeId":"DROPDOWN_CLOSE","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-20","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-43"}},"mediaQueries":["medium","small","tiny"],"target":{"id":"68d432bac403fe894c6c9ea7|52669195-da0d-71ef-f2e0-e3eb96929372","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"68d432bac403fe894c6c9ea7|52669195-da0d-71ef-f2e0-e3eb96929372","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1694642538863},"e-45":{"id":"e-45","name":"","animationType":"preset","eventTypeId":"DROPDOWN_OPEN","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-3","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-46"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"68d432bac403fe894c6c9ea7|52669195-da0d-71ef-f2e0-e3eb96929372","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"68d432bac403fe894c6c9ea7|52669195-da0d-71ef-f2e0-e3eb96929372","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1694642538863},"e-46":{"id":"e-46","name":"","animationType":"preset","eventTypeId":"DROPDOWN_CLOSE","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-11","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-45"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"68d432bac403fe894c6c9ea7|52669195-da0d-71ef-f2e0-e3eb96929372","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"68d432bac403fe894c6c9ea7|52669195-da0d-71ef-f2e0-e3eb96929372","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1694642538863},"e-51":{"id":"e-51","name":"","animationType":"preset","eventTypeId":"DROPDOWN_OPEN","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-3","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-52"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"68d432bac403fe894c6c9ea7|31742b66-ba64-ce0d-b37b-9f9454a0eace","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"68d432bac403fe894c6c9ea7|31742b66-ba64-ce0d-b37b-9f9454a0eace","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1700068106057},"e-52":{"id":"e-52","name":"","animationType":"preset","eventTypeId":"DROPDOWN_CLOSE","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-11","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-51"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"68d432bac403fe894c6c9ea7|31742b66-ba64-ce0d-b37b-9f9454a0eace","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"68d432bac403fe894c6c9ea7|31742b66-ba64-ce0d-b37b-9f9454a0eace","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1700068106057},"e-53":{"id":"e-53","name":"","animationType":"preset","eventTypeId":"DROPDOWN_OPEN","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-19","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-54"}},"mediaQueries":["medium","small","tiny"],"target":{"id":"68d432bac403fe894c6c9ea7|31742b66-ba64-ce0d-b37b-9f9454a0eace","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"68d432bac403fe894c6c9ea7|31742b66-ba64-ce0d-b37b-9f9454a0eace","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1700068106057},"e-54":{"id":"e-54","name":"","animationType":"preset","eventTypeId":"DROPDOWN_CLOSE","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-20","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-53"}},"mediaQueries":["medium","small","tiny"],"target":{"id":"68d432bac403fe894c6c9ea7|31742b66-ba64-ce0d-b37b-9f9454a0eace","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"68d432bac403fe894c6c9ea7|31742b66-ba64-ce0d-b37b-9f9454a0eace","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1700068106057}},"actionLists":{"a":{"id":"a","title":"Navbar menu -> OPEN","actionItemGroups":[{"actionItems":[{"id":"a-n","actionTypeId":"STYLE_SIZE","config":{"delay":0,"easing":"inOutQuint","duration":200,"target":{"useEventTarget":"CHILDREN","selector":".menu-icon-line-middle","selectorGuids":["e072d2fd-0192-e544-ee2d-d264c3915e77"]},"widthValue":0,"widthUnit":"px","heightUnit":"PX","locked":false}},{"id":"a-n-2","actionTypeId":"TRANSFORM_MOVE","config":{"delay":0,"easing":"inOutQuint","duration":400,"target":{"useEventTarget":"CHILDREN","selector":".menu-icon","selectorGuids":["e072d2fd-0192-e544-ee2d-d264c3915e75"]},"yValue":-8,"xUnit":"PX","yUnit":"px","zUnit":"PX"}},{"id":"a-n-3","actionTypeId":"TRANSFORM_MOVE","config":{"delay":0,"easing":"inOutQuint","duration":400,"target":{"useEventTarget":"CHILDREN","selector":".menu-icon-line-top","selectorGuids":["e072d2fd-0192-e544-ee2d-d264c3915e78"]},"yValue":8,"xUnit":"PX","yUnit":"px","zUnit":"PX"}},{"id":"a-n-4","actionTypeId":"TRANSFORM_ROTATE","config":{"delay":0,"easing":"inOutQuint","duration":600,"target":{"useEventTarget":"CHILDREN","selector":".menu-icon-line-top","selectorGuids":["e072d2fd-0192-e544-ee2d-d264c3915e78"]},"zValue":-45,"xUnit":"DEG","yUnit":"DEG","zUnit":"deg"}},{"id":"a-n-5","actionTypeId":"TRANSFORM_ROTATE","config":{"delay":0,"easing":"inOutQuint","duration":600,"target":{"useEventTarget":"CHILDREN","selector":".menu-icon","selectorGuids":["e072d2fd-0192-e544-ee2d-d264c3915e75"]},"zValue":45,"xUnit":"DEG","yUnit":"DEG","zUnit":"deg"}}]}],"useFirstGroupAsInitialState":false,"createdOn":1626168378054},"a-2":{"id":"a-2","title":"Navbar menu -> CLOSE","actionItemGroups":[{"actionItems":[{"id":"a-2-n","actionTypeId":"TRANSFORM_MOVE","config":{"delay":0,"easing":"inOutQuint","duration":600,"target":{"useEventTarget":"CHILDREN","selector":".menu-icon","selectorGuids":["e072d2fd-0192-e544-ee2d-d264c3915e75"]},"yValue":0,"xUnit":"PX","yUnit":"px","zUnit":"PX"}},{"id":"a-2-n-2","actionTypeId":"TRANSFORM_MOVE","config":{"delay":0,"easing":"inOutQuint","duration":600,"target":{"useEventTarget":"CHILDREN","selector":".menu-icon-line-top","selectorGuids":["e072d2fd-0192-e544-ee2d-d264c3915e78"]},"yValue":0,"xUnit":"PX","yUnit":"px","zUnit":"PX"}},{"id":"a-2-n-3","actionTypeId":"TRANSFORM_ROTATE","config":{"delay":0,"easing":"inOutQuint","duration":400,"target":{"useEventTarget":"CHILDREN","selector":".menu-icon","selectorGuids":["e072d2fd-0192-e544-ee2d-d264c3915e75"]},"zValue":0,"xUnit":"DEG","yUnit":"DEG","zUnit":"deg"}},{"id":"a-2-n-4","actionTypeId":"TRANSFORM_ROTATE","config":{"delay":0,"easing":"inOutQuint","duration":400,"target":{"useEventTarget":"CHILDREN","selector":".menu-icon-line-top","selectorGuids":["e072d2fd-0192-e544-ee2d-d264c3915e78"]},"zValue":0,"xUnit":"DEG","yUnit":"DEG","zUnit":"deg"}},{"id":"a-2-n-5","actionTypeId":"STYLE_SIZE","config":{"delay":400,"easing":"inOutQuint","duration":200,"target":{"useEventTarget":"CHILDREN","selector":".menu-icon-line-middle","selectorGuids":["e072d2fd-0192-e544-ee2d-d264c3915e77"]},"widthValue":24,"widthUnit":"px","heightUnit":"PX","locked":false}}]}],"useFirstGroupAsInitialState":false,"createdOn":1626168766736},"a-3":{"id":"a-3","title":"Navbar01 -> OPEN","actionItemGroups":[{"actionItems":[{"id":"a-3-n","actionTypeId":"STYLE_OPACITY","config":{"delay":0,"easing":"ease","duration":500,"target":{"useEventTarget":"CHILDREN","selector":".dropdown-list","selectorGuids":["e072d2fd-0192-e544-ee2d-d264c3915e9b"]},"value":0,"unit":""}}]},{"actionItems":[{"id":"a-3-n-2","actionTypeId":"TRANSFORM_ROTATE","config":{"delay":0,"easing":"ease","duration":300,"target":{},"zValue":180,"xUnit":"DEG","yUnit":"DEG","zUnit":"deg"}},{"id":"a-3-n-3","actionTypeId":"STYLE_OPACITY","config":{"delay":0,"easing":"ease","duration":300,"target":{"useEventTarget":"CHILDREN","selector":".dropdown-list","selectorGuids":["e072d2fd-0192-e544-ee2d-d264c3915e9b"]},"value":1,"unit":""}}]}],"useFirstGroupAsInitialState":true,"createdOn":1626161550593},"a-11":{"id":"a-11","title":"Navbar01 -> CLOSE","actionItemGroups":[{"actionItems":[{"id":"a-11-n","actionTypeId":"TRANSFORM_ROTATE","config":{"delay":0,"easing":"ease","duration":400,"target":{},"zValue":0,"xUnit":"DEG","yUnit":"DEG","zUnit":"deg"}},{"id":"a-11-n-2","actionTypeId":"STYLE_OPACITY","config":{"delay":0,"easing":"ease","duration":300,"target":{"useEventTarget":"CHILDREN","selector":".dropdown-list","selectorGuids":["e072d2fd-0192-e544-ee2d-d264c3915e9b"]},"value":0,"unit":""}}]}],"useFirstGroupAsInitialState":false,"createdOn":1626161607847},"a-19":{"id":"a-19","title":"Navbar01 dropdown (tablet) -> OPEN","actionItemGroups":[{"actionItems":[{"id":"a-19-n","actionTypeId":"STYLE_SIZE","config":{"delay":0,"easing":"ease","duration":200,"target":{"useEventTarget":"CHILDREN","selector":".dropdown-list","selectorGuids":["e072d2fd-0192-e544-ee2d-d264c3915e9b"]},"heightValue":0,"widthUnit":"PX","heightUnit":"px","locked":false}}]},{"actionItems":[{"id":"a-19-n-2","actionTypeId":"STYLE_SIZE","config":{"delay":0,"easing":"ease","duration":300,"target":{"useEventTarget":"CHILDREN","selector":".dropdown-list","selectorGuids":["e072d2fd-0192-e544-ee2d-d264c3915e9b"]},"widthUnit":"PX","heightUnit":"AUTO","locked":false}}]}],"useFirstGroupAsInitialState":true,"createdOn":1626242958157},"a-20":{"id":"a-20","title":"Navbar01 dropdown (tablet) -> CLOSE","actionItemGroups":[{"actionItems":[{"id":"a-20-n","actionTypeId":"STYLE_SIZE","config":{"delay":0,"easing":"ease","duration":300,"target":{"useEventTarget":"CHILDREN","selector":".dropdown-list","selectorGuids":["e072d2fd-0192-e544-ee2d-d264c3915e9b"]},"heightValue":0,"widthUnit":"PX","heightUnit":"px","locked":false}}]}],"useFirstGroupAsInitialState":false,"createdOn":1626242958157}},"site":{"mediaQueries":[{"key":"main","min":992,"max":10000},{"key":"medium","min":768,"max":991},{"key":"small","min":480,"max":767},{"key":"tiny","min":0,"max":479}]}}'
);

export function Navbar({ as: _Component = _Builtin.Section }) {
  _interactions.useInteractions(_interactionsData, _styles);

  return (
    <_Component
      className={_utils.cx(_styles, "navbar")}
      grid={{
        type: "section",
      }}
      tag="section"
    >
      <_Builtin.NavbarWrapper
        className={_utils.cx(_styles, "navbar-wrapper")}
        data-w-id="1fa6f97b-84f7-2db3-29cb-1275161e4330"
        tag="div"
        config={{
          animation: "default",
          collapse: "medium",
          docHeight: false,
          duration: 400,
          easing: "ease",
          easing2: "ease",
          noScroll: false,
        }}
      >
        <_Builtin.Block
          className={_utils.cx(_styles, "navbar-container")}
          tag="div"
        >
          <_Builtin.NavbarBrand
            className={_utils.cx(_styles, "navbar-logo-link")}
            options={{
              href: "#",
            }}
          >
            <_Builtin.Image
              loading="lazy"
              width="auto"
              height="auto"
              alt="AstralFund logo"
              src="https://cdn.prod.website-files.com/68d432b9c403fe894c6c9487/68d432bac403fe894c6c9eca_AstralFund%20Logo.svg"
            />
          </_Builtin.NavbarBrand>
          <_Builtin.NavbarMenu
            className={_utils.cx(_styles, "navbar-menu")}
            tag="nav"
            role="navigation"
          >
            <_Builtin.Block
              className={_utils.cx(_styles, "navbar-menu-left")}
              tag="div"
            >
              <_Builtin.NavbarLink
                className={_utils.cx(_styles, "navbar-link")}
                options={{
                  href: "https://www.astralfundbank.com/",
                  target: "_blank",
                }}
              >
                {"Features"}
              </_Builtin.NavbarLink>
              <_Builtin.NavbarLink
                className={_utils.cx(_styles, "navbar-link")}
                options={{
                  href: "https://www.astralfundbank.com/",
                  target: "_blank",
                }}
              >
                {"Products"}
              </_Builtin.NavbarLink>
              <_Builtin.DropdownWrapper
                className={_utils.cx(_styles, "menu-dropdown")}
                data-w-id="1fa6f97b-84f7-2db3-29cb-1275161e433a"
                tag="div"
                delay={300}
                hover={false}
              >
                <_Builtin.DropdownToggle
                  className={_utils.cx(_styles, "dropdown-toggle")}
                  tag="div"
                >
                  <_Builtin.Icon
                    widget={{
                      type: "icon",
                      icon: "dropdown-toggle",
                    }}
                  />
                  <_Builtin.Block
                    className={_utils.cx(_styles, "dropdown-title")}
                    tag="div"
                  >
                    {"Resources"}
                  </_Builtin.Block>
                </_Builtin.DropdownToggle>
                <_Builtin.DropdownList
                  className={_utils.cx(_styles, "dropdown-list")}
                  tag="nav"
                >
                  <_Builtin.Block
                    className={_utils.cx(_styles, "dropdown-link-menu")}
                    tag="div"
                  >
                    <_Builtin.Link
                      className={_utils.cx(_styles, "dropdown-link")}
                      button={false}
                      block="inline"
                      options={{
                        href: "#",
                      }}
                    >
                      <_Builtin.Block
                        className={_utils.cx(_styles, "dropdown-links")}
                        tag="div"
                      >
                        {"Blog"}
                      </_Builtin.Block>
                      <_Builtin.Block
                        className={_utils.cx(_styles, "paragraph-small")}
                        tag="div"
                      >
                        {
                          "Stay updated with the latest financial tips and news."
                        }
                      </_Builtin.Block>
                    </_Builtin.Link>
                    <_Builtin.Link
                      className={_utils.cx(_styles, "dropdown-link")}
                      button={false}
                      block="inline"
                      options={{
                        href: "#",
                      }}
                    >
                      <_Builtin.Block
                        className={_utils.cx(_styles, "dropdown-links")}
                        tag="div"
                      >
                        {"Customer stories"}
                      </_Builtin.Block>
                      <_Builtin.Block
                        className={_utils.cx(_styles, "paragraph-small")}
                        tag="div"
                      >
                        {
                          "Discover how AstralFund has impacted real customers' lives."
                        }
                      </_Builtin.Block>
                    </_Builtin.Link>
                    <_Builtin.Link
                      className={_utils.cx(_styles, "dropdown-link")}
                      button={false}
                      block="inline"
                      options={{
                        href: "#",
                      }}
                    >
                      <_Builtin.Block
                        className={_utils.cx(_styles, "dropdown-links")}
                        tag="div"
                      >
                        {"Events"}
                      </_Builtin.Block>
                      <_Builtin.Block
                        className={_utils.cx(_styles, "paragraph-small")}
                        tag="div"
                      >
                        {
                          "Explore upcoming financial seminars, webinars, and workshops."
                        }
                      </_Builtin.Block>
                    </_Builtin.Link>
                    <_Builtin.Link
                      className={_utils.cx(_styles, "dropdown-link")}
                      button={false}
                      block="inline"
                      options={{
                        href: "#",
                      }}
                    >
                      <_Builtin.Block
                        className={_utils.cx(_styles, "dropdown-links")}
                        tag="div"
                      >
                        {"Savings"}
                      </_Builtin.Block>
                      <_Builtin.Block
                        className={_utils.cx(_styles, "paragraph-small")}
                        tag="div"
                      >
                        {
                          "Learn how to grow your nest egg with our savings accounts."
                        }
                      </_Builtin.Block>
                    </_Builtin.Link>
                    <_Builtin.Link
                      className={_utils.cx(_styles, "dropdown-link")}
                      button={false}
                      block="inline"
                      options={{
                        href: "#",
                      }}
                    >
                      <_Builtin.Block
                        className={_utils.cx(_styles, "dropdown-links")}
                        tag="div"
                      >
                        {"Spending"}
                      </_Builtin.Block>
                      <_Builtin.Block
                        className={_utils.cx(_styles, "paragraph-small")}
                        tag="div"
                      >
                        {
                          "Manage your finances effectively with our spending tools"
                        }
                      </_Builtin.Block>
                    </_Builtin.Link>
                    <_Builtin.Link
                      className={_utils.cx(_styles, "dropdown-link")}
                      button={false}
                      block="inline"
                      options={{
                        href: "#",
                      }}
                    >
                      <_Builtin.Block
                        className={_utils.cx(_styles, "dropdown-links")}
                        tag="div"
                      >
                        {"Loans andcredit"}
                      </_Builtin.Block>
                      <_Builtin.Block
                        className={_utils.cx(_styles, "paragraph-small")}
                        tag="div"
                      >
                        {
                          "Explore our lending options, from personal loans to credit cards."
                        }
                      </_Builtin.Block>
                    </_Builtin.Link>
                  </_Builtin.Block>
                </_Builtin.DropdownList>
              </_Builtin.DropdownWrapper>
              <_Builtin.NavbarLink
                className={_utils.cx(_styles, "navbar-link")}
                options={{
                  href: "#",
                }}
              >
                {"Contact"}
              </_Builtin.NavbarLink>
            </_Builtin.Block>
            <_Builtin.Block
              className={_utils.cx(_styles, "navbar-menu-right")}
              tag="div"
            >
              <_Builtin.NotSupported _atom="LocalesWrapper" />
              <_Builtin.Block
                className={_utils.cx(_styles, "navbar-button-wrapper")}
                tag="div"
              >
                <_Builtin.Link
                  className={_utils.cx(_styles, "button-secondary", "nav")}
                  button={false}
                  block="inline"
                  options={{
                    href: "#",
                  }}
                >
                  <_Builtin.Block
                    className={_utils.cx(_styles, "text-block-2")}
                    tag="div"
                  >
                    {"Log in"}
                  </_Builtin.Block>
                </_Builtin.Link>
                <_Builtin.Link
                  className={_utils.cx(_styles, "button", "nav")}
                  button={false}
                  block="inline"
                  options={{
                    href: "#",
                  }}
                >
                  <_Builtin.Block
                    className={_utils.cx(_styles, "text-block")}
                    tag="div"
                  >
                    {"Get started"}
                  </_Builtin.Block>
                </_Builtin.Link>
              </_Builtin.Block>
            </_Builtin.Block>
          </_Builtin.NavbarMenu>
          <_Builtin.NavbarButton
            className={_utils.cx(_styles, "navbar-menu-button")}
            tag="div"
          >
            <_Builtin.Block
              className={_utils.cx(_styles, "menu-icon-component")}
              tag="div"
            >
              <_Builtin.Block
                className={_utils.cx(_styles, "menu-icon-line-top")}
                tag="div"
              />
              <_Builtin.Block
                className={_utils.cx(_styles, "menu-icon-line-middle")}
                tag="div"
              >
                <_Builtin.Block
                  className={_utils.cx(_styles, "menu-icon-middle-line")}
                  tag="div"
                />
              </_Builtin.Block>
              <_Builtin.Block
                className={_utils.cx(_styles, "menu-icon")}
                tag="div"
              />
            </_Builtin.Block>
          </_Builtin.NavbarButton>
        </_Builtin.Block>
      </_Builtin.NavbarWrapper>
    </_Component>
  );
}

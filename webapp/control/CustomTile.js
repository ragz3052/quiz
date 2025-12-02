sap.ui.define([
    "sap/ui/core/Control"
], function (Control) {
    "use strict";

    return Control.extend("quiz.control.CustomTile", {

        metadata: {
            properties: {
                value: { type: "string" },
                index: { type: "int" },
                flipped: { type: "boolean", defaultValue: false, invalidate: true }
            },
            events: {
                press: {}
            }
        },

        renderer: {
            apiVersion: 2,
            render: function (rm, oControl) {

                rm.openStart("div", oControl);
                rm.class("customTile");
                rm.class("matchReset");

                if (oControl.getFlipped()) {
                    rm.class("flipped");
                }

                rm.openEnd();

                rm.openStart("div").class("tile-inner").openEnd();

                rm.openStart("div").class("tile-front").openEnd();
                rm.close("div");

                rm.openStart("div").class("tile-back").openEnd();
                rm.text(oControl.getValue());
                rm.close("div");

                rm.close("div");
                rm.close("div");
            }
        },

        onclick: function () {
            this.firePress();
        }
    });
});

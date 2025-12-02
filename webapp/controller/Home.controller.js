sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "quiz/control/CustomTile"
], function (Controller, CustomTile) {
    "use strict";

    return Controller.extend("quiz.controller.Home", {

        onInit: function () {
            this.startGame();
        },

        startGame: function () {
            this.firstCard = null;
            this.secondCard = null;
            this.lockBoard = false;
            this.matchedPairs = 0;

            this.shuffledCards = ["A", "A", "B", "B", "C", "C", "D", "D"];
            this.shuffledCards.sort(() => Math.random() - 0.5);

            this._renderCards();
            this.byId("replayBtn").setVisible(false);
            this.byId("statusText").setText("Find the matching pairs!");
        },

        _renderCards: function () {
            const board = this.byId("gameBoard");
            board.removeAllContent();

            this.shuffledCards.forEach((value, index) => {
                const card = new CustomTile({
                    value: value,
                    index: index,
                    flipped: false,
                    press: this.onCardPress.bind(this)
                });
                board.addContent(card);
            });
        },

        onCardPress: function (oEvent) {
            if (this.lockBoard) return;

            const card = oEvent.getSource();
            if (card.getFlipped()) return;

            card.setFlipped(true);

            if (!this.firstCard) {
                this.firstCard = card;
                return;
            }

            this.secondCard = card;
            this.lockBoard = true;

            this._checkMatch();
        },

        _checkMatch: function () {
            const a = this.firstCard;
            const b = this.secondCard;

            if (a.getValue() === b.getValue()) {
                a.addStyleClass("matchGreen");
                b.addStyleClass("matchGreen");

                this.matchedPairs++;

                if (this.matchedPairs === 4) {
                    this._finishGame();
                }

                this._resetTurn();
            } else {
                a.addStyleClass("matchRed");
                b.addStyleClass("matchRed");

                setTimeout(() => {
                    a.setFlipped(false);
                    b.setFlipped(false);
                    a.removeStyleClass("matchRed");
                    b.removeStyleClass("matchRed");
                    this._resetTurn();
                }, 800);
            }
        },

        _resetTurn: function () {
            this.firstCard = null;
            this.secondCard = null;
            this.lockBoard = false;
        },

        _finishGame: function () {
            this.byId("statusText").setText("🎉 Congratulations! You Won!");
            this.byId("replayBtn").setVisible(true);
        },

        onReplay: function () {
            this.startGame();
        }
    });
});

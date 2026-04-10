sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("zvendorcredit.controller.View1", {
        onInit() {
        },
         PrintFunction: function () {
            var AccountingDocumentFrom = this.getView().byId("AccountingDocumentFrom").getValue();
            var AccountingDocumentTo = this.getView().byId("AccountingDocumentTo").getValue();
            var CompanyCode = this.getView().byId("CompanyCode").getValue();
            var From_PostingDate = this.getView().byId("From_PostingDate").getValue();
            var To_PostingDate = this.getView().byId("To_PostingDate").getValue();
            var FiscalYear = this.getView().byId("FiscalYear").getValue();
            // var customerFrom = this.getView().byId("customerFrom").getValue();
            // var customerTo = this.getView().byId("customerTo").getValue();

            if (AccountingDocumentFrom === "" || FiscalYear === "" || CompanyCode === "") {
                MessageBox.error("All Fields Are Mandatory");
                return;
            }
            // Show SAP standard busy indicator
            sap.ui.core.BusyIndicator.show(0);

            if (!AccountingDocumentFrom && AccountingDocumentTo) {
                MessageBox.error("Please enter Accounting Document From");
                sap.ui.core.BusyIndicator.hide();
                return;
            }

            if (AccountingDocumentFrom && AccountingDocumentTo &&
                AccountingDocumentFrom > AccountingDocumentTo) {
                MessageBox.error("Lower range cannot be greater than higher range");
                sap.ui.core.BusyIndicator.hide();
                return;
            }

            var url = "/sap/bc/http/sap/ZHTTP_VENDOR_CREDIT";

            $.ajax({
                url: url,
                method: "POST",
                data: {
                    AccountingDocumentFrom: AccountingDocumentFrom,
                    AccountingDocumentTo: AccountingDocumentTo,
                    FiscalYear: FiscalYear,
                    CompanyCode: CompanyCode,
                    // customerFrom: customerFrom,
                    // customerTo: customerTo,
                    From_PostingDate: From_PostingDate,
                    To_PostingDate: To_PostingDate
                },
                xhrFields: {
                    withCredentials: true
                },



                success: function (result) {
                    console.log(url);
                    sap.ui.core.BusyIndicator.hide();
                    var pdfArray = result.split(",");

                    pdfArray.forEach(function (base64Pdf) {

                        var decodedPdfContent = atob(base64Pdf);
                        var byteArray = new Uint8Array(decodedPdfContent.length);

                        for (var i = 0; i < decodedPdfContent.length; i++) {
                            byteArray[i] = decodedPdfContent.charCodeAt(i);
                        }

                        var blob = new Blob([byteArray], { type: "application/pdf" });
                        var pdfUrl = URL.createObjectURL(blob);

                        window.open(pdfUrl);

                    });

                }.bind(this),

                error: function (xhr) {
                    sap.ui.core.BusyIndicator.hide();
                    MessageBox.error("Print Failed\n" + xhr.responseText);
                }
            });
        }
    });
});
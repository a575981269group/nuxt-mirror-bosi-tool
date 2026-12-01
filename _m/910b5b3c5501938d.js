
                                            ContactForm.addEventListener("submit", (e) => {
                                                e.preventDefault();

                                                const button = $("#contact_submit");

                                                button.attr("disabled", true);

                                                var ProID, Subject, Company, Email, Name, Tel, Content;
                                                ProID = $("#ContactForm").attr("data-proid").trim();
                                                Subject = $("input#contact_subject").val().trim();
                                                Company = $("input#contact_company").val().trim();
                                                Name = $("input#contact_name").val().trim();
                                                Email = $("input#contact_email").val().trim();
                                                Tel = $("input#contact_tel").val().trim();
                                                Content = $("#contact_content").val();

                                                button.html("Please Wait...");

                                                var url = window.location.pathname;
                                                $.ajax({
                                                    type: "POST",
                                                    url: "/AjaxData.ashx",
                                                    data: "Action=AddBook&ProID=" + encodeURIComponent(ProID) + "&Subject=" + encodeURIComponent(Subject) + "&Company=" + encodeURIComponent(Company) + "&Email=" + encodeURIComponent(Email)
                                                        + "&Name=" + encodeURIComponent(Name) + "&Url=" + encodeURIComponent(url) + "&Tel=" + encodeURIComponent(Tel) + "&Message=" + encodeURIComponent(Content),
                                                    success: function (ret) {
                                                        if (ret == "200") {
                                                            window.location.href = "/thank.html";
                                                        }
                                                        else {
                                                            alert(ret);
                                                            button.html("Submit<i class=\"iconfont\">&#xe62b;</i>");
                                                button.attr("disabled", false);
                                            }
                                        },
                                        error: function (XMLHttpRequest, textStatus, errorThrown) {
                                            alert("Erro"); button.html("Submit<i class=\"iconfont\">&#xe62b;</i>"); button.attr("disabled", false);
                                        }
                                    });
                                });
                                        
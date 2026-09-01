$(document).ready(() => {

  $("#go").click(() => {
    let userinput = $("#search-input").val();

    $.ajax({
      url: 'https://api.giphy.com/v1/gifs/search',
      data: {
        api_key: 'qQsylU1Gp62CHk56chniCRtpSHPmIRSL',
        q: userinput,
        limit: 16
      }
    })
    .done((res) => {
      $("#results").empty();

      $.each(res.data, (index, element) => {
        let gifUrl = element.images.original.url;
        $("#results").append(`<img src="${gifUrl}" style="width:150px; margin:10px;">`);
      });
    })
    .fail((err) => {
      console.log("Something went wrong:", err);
    });

  });

});
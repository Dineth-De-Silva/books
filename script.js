const iframe = document.getElementById("iframe");
const side_iframe = document.getElementById("side_iframe");
iframe.addEventListener("load", () => {
  innerDoc = iframe.contentDocument || iframe.contentWindow.document;
  const viewer = innerDoc.getElementById("viewer");
  viewer.addEventListener("mouseup", () => {
    const selection = iframe.contentWindow.getSelection();
    if (selection.rangeCount > 0) {
      // Get the range of the selection
      const range = selection.getRangeAt(0);

      // Check if the selected range is contained within the container element
      if (viewer.contains(range.commonAncestorContainer)) {
        // Get the selected text as a string
        selectedText = selection.toString();
        if (selectedText.length > 1) {
          var url = "https://en.wikipedia.org/w/api.php";

          var params = new URLSearchParams({
            action: "opensearch",
            search: selectedText,
            namespace: "*",
            origin: "*",
          });

          fetch(`${url}?${params}`)
            .then(function (response) {
              return response.json();
            })
            .then(function (data) {
              side_iframe.src = `${data[3][0]}`;
            })
            .catch(function (error) {
              console.log(error);
            });
        }
      } else {
        console.log("Selection is outside the viewer");
      }
    }
  });
});

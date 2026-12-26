var mainWindow = new function() {
  var panelStack = [];

  this.panel = function(newPanel) {
    if (newPanel == null) {
      return panelStack.length ? panelStack[panelStack.length - 1] : null;
    } else {
      if (panelStack.length == 0) {
        // Assume this is the first panel. gdrive
        panelStack.push(newPanel);
      } else {
        var current = this.panel();
        if (current === newPanel) return current;
        dom.addPanel(newPanel.id);
        if (current)
          dom.removePanel(current.id);
        panelStack.push(newPanel);
        return newPanel;
      }
    }
  };

  this.back = function() {
    if (panelStack.length <= 1) return false;
    var top = this.panel();
    if (top && typeof top.interruptBack === "function" && top.interruptBack() === false) {
      return false;
    }
    var leaving = panelStack.pop();
    var shown = this.panel();
    if (shown && shown.id) {
      dom.addPanel(shown.id);
    }
    if (leaving && leaving.id) {
      dom.removePanel(leaving.id);
    }
    if (shown && typeof shown.show === "function") {
      shown.show();
    }
    return true;
  };

  if (typeof api !== "undefined" && typeof api.onBack === "function") {
    api.onBack(function() { return mainWindow.back(); });
  }

}();

if (typeof api !== "undefined" && typeof api.onReady === "function") {
  api.onReady(function () {
    authPanel = new AuthPanel();
    changePanel = new ChangePanel();
    entriesPanel = new EntriesPanel();
    gdrivePanel = new GdrivePanel();
    if (mainWindow.panel() == null) {
      mainWindow.panel(gdrivePanel);
      gdrivePanel.prepare(true);
    }
  });
}
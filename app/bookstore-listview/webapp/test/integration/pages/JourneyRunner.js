sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"bookstorelistview/test/integration/pages/BooksList",
	"bookstorelistview/test/integration/pages/BooksObjectPage",
	"bookstorelistview/test/integration/pages/ChaptersObjectPage"
], function (JourneyRunner, BooksList, BooksObjectPage, ChaptersObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('bookstorelistview') + '/test/flpSandbox.html#bookstorelistview-tile',
        pages: {
			onTheBooksList: BooksList,
			onTheBooksObjectPage: BooksObjectPage,
			onTheChaptersObjectPage: ChaptersObjectPage
        },
        async: true
    });

    return runner;
});


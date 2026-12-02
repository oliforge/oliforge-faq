jQuery( function ( $ ) {
	var $box = $( '#oliforge-faq-items' );
	var $rows = $box.find( '.oliforge-faq-rows' );
	var tpl = $( '#oliforge-faq-template' ).html();
	var next = $rows.children().length;

	function reindex() {
		$rows.children().each( function ( i ) {
			$( this ).find( '[name]' ).each( function () {
				this.name = this.name.replace( /oliforge_faq_items\[[^\]]*\]/, 'oliforge_faq_items[' + i + ']' );
			} );
		} );
		next = $rows.children().length;
	}

	$( '#oliforge-faq-add' ).on( 'click', function () {
		$rows.append( tpl.replace( /__INDEX__/g, next ) );
		next++;
		$rows.children().last().find( 'input' ).trigger( 'focus' );
	} );

	$box.on( 'click', '.oliforge-faq-remove', function () {
		$( this ).closest( '.oliforge-faq-row' ).remove();
		reindex();
	} );

	$rows.sortable( { handle: '.oliforge-faq-handle', axis: 'y', update: reindex } );

	// Send all questions as one field: PHP drops fields above max_input_vars (1000 by default),
	// which silently cut long FAQs. "formdata" changes only what is sent, not the page.
	$box.closest( 'form' ).on( 'formdata', function ( event ) {
		var data = event.originalEvent.formData;
		var items = $rows.children().map( function () {
			// Line breaks as a normal form submission sends them.
			var answer = $( this ).find( 'textarea' ).val().replace( /\r?\n/g, '\r\n' );
			return { q: $( this ).find( 'input[type="text"]' ).val(), a: answer };
		} ).get();
		Array.from( data.keys() ).forEach( function ( key ) {
			if ( key.indexOf( 'oliforge_faq_items[' ) === 0 ) {
				data.delete( key );
			}
		} );
		data.set( 'oliforge_faq_items_json', JSON.stringify( items ) );
	} );
} );

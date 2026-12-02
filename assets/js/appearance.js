jQuery( function ( $ ) {
	var $preview = $( '#oliforge-faq-preview' );

	// "initial" makes var() fall back to the theme value, like an empty setting does.
	function apply( property, value ) {
		$preview[ 0 ].style.setProperty( property, value || 'initial' );
	}

	function applySize( input ) {
		var value = input.value === '' ? '' : Math.max( 0, Math.min( Number( input.max ), parseInt( input.value, 10 ) || 0 ) ) + 'px';
		apply( input.getAttribute( 'data-property' ), value );
	}

	$( '.oliforge-faq-color' ).each( function () {
		var input = this;
		var property = input.getAttribute( 'data-property' );
		$( input ).wpColorPicker( {
			change: function ( event, ui ) {
				apply( property, ui.color.toString() );
			},
			clear: function () {
				apply( property, '' );
			},
		} );
		$( input ).on( 'input', function () {
			if ( this.value === '' || /^#([0-9a-f]{3}){1,2}$/i.test( this.value ) ) {
				apply( property, this.value );
			}
		} );
		apply( property, input.value );
	} );

	$( '.oliforge-faq-size' ).on( 'input change', function () {
		applySize( this );
	} ).each( function () {
		applySize( this );
	} );

	function updateClasses() {
		$preview.attr( 'class', 'oliforge-faq oliforge-faq--' + $( 'input[name$="[look]"]:checked' ).val() + ' oliforge-faq--icon-' + $( 'input[name$="[icon]"]:checked' ).val() );
	}
	$( '.oliforge-faq-looks input' ).on( 'change', updateClasses );

	$( '#oliforge-faq-reset' ).on( 'click', function () {
		$( '.oliforge-faq-color' ).each( function () {
			$( this ).val( '' ).closest( '.wp-picker-container' ).find( '.wp-color-result' ).css( 'background-color', '' );
			apply( this.getAttribute( 'data-property' ), '' );
		} );
		$( '.oliforge-faq-size' ).val( '' ).each( function () {
			applySize( this );
		} );
	} );

	$( '.oliforge-faq-scheme' ).on( 'click', function () {
		var scheme = this.getAttribute( 'data-scheme' );
		$( '.oliforge-faq-stage' ).attr( 'data-scheme', scheme );
		$( '.oliforge-faq-scheme' ).attr( 'aria-pressed', 'false' );
		this.setAttribute( 'aria-pressed', 'true' );
	} );
} );
